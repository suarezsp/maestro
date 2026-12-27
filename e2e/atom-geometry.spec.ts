import { expect, test } from '@playwright/test';
import { openShowcase, settleMotion } from './helpers.ts';

const CENTER_TOL = 0.25;
const GLYPH_TOL = 0.1;
const CLEARANCE_TOL = 0.15;

for (const dpr of [1, 2] as const) {
  test.describe(`Atom optical geometry & centering @${dpr}x`, () => {
    test.use({ deviceScaleFactor: dpr });

    test('Switch, Checkbox, Radio and Spinner keep glyphs centered and Switch SVGs whole-pixel', async ({ page }) => {
      await openShowcase(page, { reduced: true });
      await settleMotion(page);

      const data = await page.evaluate(() => {
        const center = (r: DOMRect) => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
        const pathDelta = (svg: SVGSVGElement, path: SVGGraphicsElement, targetRect: DOMRect) => {
          const bb = path.getBBox();
          const vb = svg.viewBox.baseVal;
          const sr = svg.getBoundingClientRect();
          const sx = sr.width / (vb.width || 24);
          const sy = sr.height / (vb.height || 24);
          const px = sr.left + (bb.x + bb.width / 2 - vb.x) * sx;
          const py = sr.top + (bb.y + bb.height / 2 - vb.y) * sy;
          const tc = center(targetRect);
          return { dx: px - tc.x, dy: py - tc.y };
        };

        const switches = [...document.querySelectorAll<HTMLElement>('.m-switch-wrap')].map((wrap) => {
          const btn = wrap.querySelector<HTMLElement>('.m-switch')!;
          const thumb = wrap.querySelector<HTMLElement>('.m-switch-thumb')!;
          const svg = thumb.querySelector<SVGSVGElement>('svg');
          const path = svg?.querySelector<SVGGraphicsElement>('path');
          const br = btn.getBoundingClientRect();
          const tr = thumb.getBoundingClientRect();
          const sr = svg?.getBoundingClientRect();
          const activeGap = btn.dataset.state === 'on' ? br.right - tr.right : tr.left - br.left;
          return {
            size: wrap.dataset.size ?? 'md',
            state: btn.dataset.state ?? 'off',
            gapTop: tr.top - br.top,
            gapBot: br.bottom - tr.bottom,
            activeGap,
            svgW: sr?.width ?? null,
            svgH: sr?.height ?? null,
            glyph: svg && path ? pathDelta(svg, path, tr) : null,
          };
        });

        const checkboxes = [...document.querySelectorAll<HTMLElement>('.m-check')].map((el) => {
          const box = el.querySelector<HTMLElement>('.m-check-box')!;
          const svg = box.querySelector<SVGSVGElement>('svg')!;
          const path = svg.querySelector<SVGGraphicsElement>('path')!;
          const br = box.getBoundingClientRect();
          const lbl = el.querySelector<HTMLElement>('.m-check-label');
          const lr = lbl?.getBoundingClientRect();
          return {
            size: el.dataset.size ?? 'md',
            state: el.dataset.state ?? 'off',
            boxW: br.width,
            radius: parseFloat(getComputedStyle(box).borderTopLeftRadius),
            glyph: pathDelta(svg, path, br),
            boxVsLabelDy: lr ? center(br).y - center(lr).y : 0,
          };
        });

        const radios = [...document.querySelectorAll<HTMLElement>('.m-radio[data-state="on"]')].map((el) => {
          const circle = el.querySelector<HTMLElement>('.m-radio-circle')!.getBoundingClientRect();
          const dot = el.querySelector<HTMLElement>('.m-radio-dot')!.getBoundingClientRect();
          return {
            dx: center(dot).x - center(circle).x,
            dy: center(dot).y - center(circle).y,
          };
        });

        const spinners = [...document.querySelectorAll<HTMLElement>('.m-spinner')].map((el) => {
          const svg = el.querySelector<SVGSVGElement>('svg')!;
          const arc = svg.querySelector<SVGGraphicsElement>('.m-spinner-arc')!;
          return {
            status: el.dataset.status ?? 'idle',
            glyph: pathDelta(svg, arc, el.getBoundingClientRect()),
          };
        });

        return { switches, checkboxes, radios, spinners };
      });

      expect(data.switches.length).toBeGreaterThan(5);
      for (const s of data.switches) {
        expect(Math.abs(s.gapTop - s.gapBot), `switch vertical gap (${s.size} ${s.state})`).toBeLessThanOrEqual(
          CENTER_TOL,
        );
        expect(Math.abs(s.gapTop - s.activeGap), `switch active-end gap (${s.size} ${s.state})`).toBeLessThanOrEqual(
          CENTER_TOL,
        );
        if (s.svgW !== null && s.svgH !== null) {
          expect(Math.abs(s.svgW - Math.round(s.svgW)), `switch SVG integer width (${s.size})`).toBeLessThanOrEqual(
            0.01,
          );
          expect(Math.abs(s.svgH - Math.round(s.svgH)), `switch SVG integer height (${s.size})`).toBeLessThanOrEqual(
            0.01,
          );
        }
        if (s.glyph) {
          expect(Math.abs(s.glyph.dx), `switch glyph dx (${s.size} ${s.state})`).toBeLessThanOrEqual(GLYPH_TOL);
          expect(Math.abs(s.glyph.dy), `switch glyph dy (${s.size} ${s.state})`).toBeLessThanOrEqual(GLYPH_TOL);
        }
      }

      for (const c of data.checkboxes) {
        expect(Math.abs(c.glyph.dx), `checkbox glyph dx (${c.size} ${c.state})`).toBeLessThanOrEqual(GLYPH_TOL);
        expect(Math.abs(c.glyph.dy), `checkbox glyph dy (${c.size} ${c.state})`).toBeLessThanOrEqual(GLYPH_TOL);
        expect(Math.abs(c.boxVsLabelDy), `checkbox box/label dy (${c.size})`).toBeLessThanOrEqual(CENTER_TOL);
        expect(c.radius / c.boxW, `checkbox radius ratio (${c.size})`).toBeLessThanOrEqual(0.35);
      }

      for (const r of data.radios) {
        expect(Math.abs(r.dx)).toBeLessThanOrEqual(CENTER_TOL);
        expect(Math.abs(r.dy)).toBeLessThanOrEqual(CENTER_TOL);
      }

      for (const sp of data.spinners) {
        expect(Math.abs(sp.glyph.dx), `spinner dx (${sp.status})`).toBeLessThanOrEqual(GLYPH_TOL);
        expect(Math.abs(sp.glyph.dy), `spinner dy (${sp.status})`).toBeLessThanOrEqual(GLYPH_TOL);
      }
    });

    test('pill atoms satisfy pi/4 * R_eff inline clearance and concentric tag/surface/fill geometry', async ({
      page,
    }) => {
      await openShowcase(page, { reduced: true });
      await settleMotion(page);
      // Finish any finite CSS entrance animations (e.g. m-badge-pop spring scale) before measuring geometry.
      await page.evaluate(() => {
        for (const anim of document.getAnimations()) {
          const timing = anim.effect?.getComputedTiming();
          if (timing && timing.iterations !== Infinity) anim.finish();
        }
      });

      const data = await page.evaluate(() => {
        const piQ = Math.PI / 4;
        const center = (r: DOMRect) => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 });

        const pills = [
          ...document.querySelectorAll<HTMLElement>(
            '#button button.m-btn:not([data-icon-only]):not([data-shape="rounded"]):not([data-shape="square"]), .m-badge:not([data-icon-only]):not([data-shape="rounded"]):not([data-shape="square"]), .m-chip, .m-field[data-shape="pill"]',
          ),
        ].map((el) => {
          const r = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          const rad = parseFloat(cs.borderTopLeftRadius);
          const rEff = Math.min(rad, r.height / 2);
          const floor = rEff * piQ;
          const isTag = el.matches('.m-chip[data-kind="tag"]');
          return {
            kind: el.className.split(' ')[0],
            size: el.dataset.size ?? 'md',
            padL: parseFloat(cs.paddingLeft),
            padR: parseFloat(cs.paddingRight),
            floor,
            checkRight: !isTag,
          };
        });

        const tagRemoves = [...document.querySelectorAll<HTMLElement>('.m-chip[data-kind="tag"]')].map((el) => {
          const r = el.getBoundingClientRect();
          const rem = el.querySelector<HTMLElement>('.m-chip-remove')!;
          const rr = rem.getBoundingClientRect();
          const svg = rem.querySelector<SVGSVGElement>('svg')!;
          const sr = svg.getBoundingClientRect();
          return {
            top: rr.top - r.top,
            bot: r.bottom - rr.bottom,
            end: r.right - rr.right,
            svgDx: center(sr).x - center(rr).x,
            svgDy: center(sr).y - center(rr).y,
          };
        });

        const dangerPanels = [...document.querySelectorAll<HTMLElement>('.m-surface[data-danger="full"]')].map((el) => {
          const cs = getComputedStyle(el);
          const pcs = getComputedStyle(el.querySelector<HTMLElement>('.m-surface-panel')!);
          return {
            outer: parseFloat(cs.borderTopLeftRadius),
            pad: parseFloat(cs.paddingTop),
            bw: parseFloat(cs.borderTopWidth),
            panel: parseFloat(pcs.borderTopLeftRadius),
          };
        });

        const sliders = [...document.querySelectorAll<HTMLElement>('.m-slider')].map((el) => {
          const tr = el.querySelector<HTMLElement>('.m-slider-track')!.getBoundingClientRect();
          const th = el.querySelector<HTMLElement>('.m-slider-thumb')!.getBoundingClientRect();
          const fill = getComputedStyle(el.querySelector<HTMLElement>('.m-slider-fill')!);
          const stops = [...el.querySelectorAll<HTMLElement>('.m-slider-stop')];
          return {
            thumbDy: center(th).y - center(tr).y,
            stopMaxDy: stops.reduce(
              (m, s) => Math.max(m, Math.abs(center(s.getBoundingClientRect()).y - center(tr).y)),
              0,
            ),
            clipPath: fill.clipPath,
          };
        });

        const progressFills = [
          ...document.querySelectorAll<HTMLElement>('.m-progress:not([data-indeterminate]) .m-progress-fill'),
        ].map((el) => ({
          clipPath: getComputedStyle(el).clipPath,
          transform: getComputedStyle(el).transform,
        }));

        return { pills, tagRemoves, dangerPanels, sliders, progressFills };
      });

      expect(data.pills.length).toBeGreaterThan(20);
      for (const p of data.pills) {
        expect(p.padL, `${p.kind}(${p.size}) padL vs pi/4*R`).toBeGreaterThanOrEqual(p.floor - CLEARANCE_TOL);
        if (p.checkRight) {
          expect(p.padR, `${p.kind}(${p.size}) padR vs pi/4*R`).toBeGreaterThanOrEqual(p.floor - CLEARANCE_TOL);
        }
      }

      for (const t of data.tagRemoves) {
        const gaps = [t.top, t.bot, t.end];
        expect(Math.max(...gaps) - Math.min(...gaps), 'chip tag remove gap symmetry').toBeLessThanOrEqual(CENTER_TOL);
        expect(Math.abs(t.svgDx)).toBeLessThanOrEqual(CENTER_TOL);
        expect(Math.abs(t.svgDy)).toBeLessThanOrEqual(CENTER_TOL);
      }

      expect(data.dangerPanels.length).toBeGreaterThan(0);
      for (const d of data.dangerPanels) {
        expect(d.panel, 'Surface danger panel E7 concentric radius').toBeCloseTo(
          Math.max(d.outer - d.pad - d.bw, 4),
          1,
        );
      }

      for (const s of data.sliders) {
        expect(Math.abs(s.thumbDy)).toBeLessThanOrEqual(CENTER_TOL);
        expect(s.stopMaxDy).toBeLessThanOrEqual(CENTER_TOL);
        expect(s.clipPath).toContain('inset(');
      }

      expect(data.progressFills.length).toBeGreaterThan(0);
      for (const pf of data.progressFills) {
        expect(pf.clipPath).toContain('inset(');
        expect(pf.transform).toBe('none');
      }
    });

    test('Switch travel and Chip tag remove button stay symmetric in RTL', async ({ page }) => {
      await openShowcase(page, { dir: 'rtl', reduced: true });
      await page.evaluate(() => document.documentElement.setAttribute('data-reduced-motion', 'true'));
      await settleMotion(page);
      await page.evaluate(async () => {
        for (const a of document.getAnimations()) {
          if (a instanceof CSSTransition) a.finish();
        }
        await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
      });

      const data = await page.evaluate(() => {
        const switches = [...document.querySelectorAll<HTMLElement>('.m-switch-wrap')].map((wrap) => {
          const btn = wrap.querySelector<HTMLElement>('.m-switch')!;
          const thumb = wrap.querySelector<HTMLElement>('.m-switch-thumb')!;
          const br = btn.getBoundingClientRect();
          const tr = thumb.getBoundingClientRect();
          return {
            size: wrap.dataset.size ?? 'md',
            state: btn.dataset.state ?? 'off',
            gapTop: tr.top - br.top,
            activeGap: btn.dataset.state === 'on' ? tr.left - br.left : br.right - tr.right,
          };
        });
        const tags = [...document.querySelectorAll<HTMLElement>('.m-chip[data-kind="tag"]')].map((el) => {
          const r = el.getBoundingClientRect();
          const rr = el.querySelector<HTMLElement>('.m-chip-remove')!.getBoundingClientRect();
          return { top: rr.top - r.top, bot: r.bottom - rr.bottom, start: rr.left - r.left };
        });
        return { switches, tags };
      });

      for (const s of data.switches) {
        expect(Math.abs(s.gapTop - s.activeGap), `RTL switch gap (${s.size} ${s.state})`).toBeLessThanOrEqual(
          CENTER_TOL,
        );
      }
      for (const t of data.tags) {
        const gaps = [t.top, t.bot, t.start];
        expect(Math.max(...gaps) - Math.min(...gaps), 'RTL chip tag remove gap symmetry').toBeLessThanOrEqual(
          CENTER_TOL,
        );
      }
    });
  });
}
