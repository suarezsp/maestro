import { expect, test, type Page } from '@playwright/test';
import { openShowcase, settleMotion } from './helpers.js';

interface TargetMeasure {
  label: string;
  rectW: number;
  rectH: number;
  hitW: number;
  hitH: number;
  hitLeft: number;
  hitTop: number;
  hitRight: number;
  hitBottom: number;
}

async function measureTargets(page: Page, selector: string): Promise<TargetMeasure[]> {
  return page.locator(selector).evaluateAll((els) => {
    const out: TargetMeasure[] = [];
    for (const el of els) {
      if (!(el instanceof HTMLElement)) continue;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;

      let hitLeft = rect.left;
      let hitTop = rect.top;
      let hitRight = rect.right;
      let hitBottom = rect.bottom;

      for (const pseudo of ['::before', '::after'] as const) {
        const ps = getComputedStyle(el, pseudo);
        if (ps.content === 'none' || ps.content === 'normal') continue;
        if (ps.position !== 'absolute' && ps.position !== 'fixed') continue;
        const pw = Number.parseFloat(ps.width) || 0;
        const ph = Number.parseFloat(ps.height) || 0;
        const borderL = Number.parseFloat(cs.borderLeftWidth) || 0;
        const borderT = Number.parseFloat(cs.borderTopWidth) || 0;
        const pl = rect.left + borderL + (Number.parseFloat(ps.left) || 0);
        const pt = rect.top + borderT + (Number.parseFloat(ps.top) || 0);
        hitLeft = Math.min(hitLeft, pl);
        hitTop = Math.min(hitTop, pt);
        hitRight = Math.max(hitRight, pl + pw);
        hitBottom = Math.max(hitBottom, pt + ph);
      }

      const name = (el.textContent?.trim() || el.getAttribute('aria-label') || '').slice(0, 28);
      const cls = Array.from(el.classList).slice(0, 2).join('.');
      out.push({
        label: el.tagName.toLowerCase() + '.' + cls + ' ("' + name + '")',
        rectW: rect.width,
        rectH: rect.height,
        hitW: hitRight - hitLeft,
        hitH: hitBottom - hitTop,
        hitLeft,
        hitTop,
        hitRight,
        hitBottom,
      });
    }
    return out;
  });
}

test.describe('44px hit-target and focus-visible audit (#78, #242)', () => {
  test('maintains >= 44px effective hit area on buttons, icon buttons, clear, stepper and pagination controls', async ({
    page,
  }) => {
    await openShowcase(page);
    await settleMotion(page);

    const targets = await measureTargets(
      page,
      '#button .m-btn, #iconbutton .m-icon-btn, .m-field-clear, .m-num-step, .m-pagination-item, .m-dropzone-remove',
    );
    expect(targets.length).toBeGreaterThan(0);

    const small = targets
      .filter((t) => t.hitW < 43.5 || t.hitH < 43.5)
      .map((t) => t.label + ': ' + t.hitW.toFixed(1) + 'x' + t.hitH.toFixed(1) + 'px');

    expect(small).toEqual([]);
  });

  test('enforces >= 24px WCAG 2.5.8 hit area on Carousel dots (no overlap), Rating halves and DataGrid resize handles', async ({
    page,
  }) => {
    await openShowcase(page);
    await settleMotion(page);

    const dots = await measureTargets(page, '.m-carousel-dot');
    expect(dots.length).toBeGreaterThan(1);
    for (const dot of dots) {
      expect(dot.rectW, dot.label + ' visual width').toBeCloseTo(8, 0);
      expect(dot.rectH, dot.label + ' visual height').toBeCloseTo(8, 0);
      expect(dot.hitW, dot.label + ' hit width').toBeGreaterThanOrEqual(23.5);
      expect(dot.hitH, dot.label + ' hit height').toBeGreaterThanOrEqual(23.5);
    }
    const sortedDots = [...dots].sort((a, b) => a.hitLeft - b.hitLeft);
    for (let i = 1; i < sortedDots.length; i++) {
      expect(
        sortedDots[i].hitLeft,
        sortedDots[i - 1].label + ' and ' + sortedDots[i].label + ' hit boxes must not overlap',
      ).toBeGreaterThanOrEqual(sortedDots[i - 1].hitRight - 0.5);
    }

    const ratingHits = await measureTargets(page, '.m-rating-hit');
    expect(ratingHits.length).toBeGreaterThan(0);
    const smallRatings = ratingHits
      .filter((t) => t.hitW < 23.5 || t.hitH < 43.5)
      .map((t) => t.label + ': ' + t.hitW.toFixed(1) + 'x' + t.hitH.toFixed(1) + 'px');
    expect(smallRatings).toEqual([]);

    const handles = await measureTargets(page, '.m-datagrid-resize');
    expect(handles.length).toBeGreaterThan(0);
    for (const h of handles) {
      expect(h.hitW, h.label + ' hit width').toBeGreaterThanOrEqual(23.5);
      expect(h.hitH, h.label + ' hit height').toBeGreaterThanOrEqual(23.5);
    }
    const firstHandle = page.locator('.m-datagrid-resize').first();
    const firstHeader = page.locator('.m-datagrid-th').first();
    const widthBefore = (await firstHeader.boundingBox())!.width;
    await firstHandle.focus();
    await page.keyboard.press('ArrowRight');
    const widthAfter = (await firstHeader.boundingBox())!.width;
    expect(widthAfter).toBeGreaterThan(widthBefore);
  });

  test('audits all interactive button/control hit targets across the showcase against WCAG 2.5.8 (24x24px)', async ({
    page,
  }) => {
    await openShowcase(page);
    await settleMotion(page);

    // Skips internal DatePicker anchor and TagInput jump link (inline text button).
    const targets = await measureTargets(
      page,
      'button:not(.m-date-anchor):not(.m-tags-jump), [role="button"], [role="radio"], [role="checkbox"], [role="switch"], [role="tab"]',
    );
    expect(targets.length).toBeGreaterThan(20);

    const small = targets
      .filter((t) => t.hitW < 23.5 || t.hitH < 23.5)
      .map((t) => t.label + ': ' + t.hitW.toFixed(1) + 'x' + t.hitH.toFixed(1) + 'px');
    expect(small).toEqual([]);
  });

  test('provides visible focus-visible styles across interactive controls', async ({ page }) => {
    await openShowcase(page);

    const hasFocusRule = await page.evaluate(() => {
      for (const sheet of Array.from(document.styleSheets)) {
        try {
          for (const rule of Array.from(sheet.cssRules)) {
            if (rule.cssText.includes(':focus-visible') && rule.cssText.includes('outline')) {
              return true;
            }
          }
        } catch {
          // ignore cross-origin sheets
        }
      }
      return false;
    });
    expect(hasFocusRule).toBe(true);

    if (test.info().project.name.startsWith('chromium')) {
      const btn = page.locator('#button .m-btn').first();
      await btn.scrollIntoViewIfNeeded();
      await page.keyboard.press('Tab');
      const focusedStyle = await page.evaluate(() => {
        const active = document.activeElement as HTMLElement | null;
        if (!active || active === document.body) return null;
        const cs = getComputedStyle(active);
        return {
          outlineStyle: cs.outlineStyle,
          outlineWidth: Number.parseFloat(cs.outlineWidth) || 0,
        };
      });
      expect(focusedStyle?.outlineStyle).not.toBe('none');
      expect(focusedStyle?.outlineWidth).toBeGreaterThanOrEqual(2);
    }
  });
});
