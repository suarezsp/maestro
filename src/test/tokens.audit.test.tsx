import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

function walk(dir: string, predicate: (file: string) => boolean): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, predicate));
    else if (predicate(full)) out.push(full);
  }
  return out;
}

describe('CSS custom property references (#247)', () => {
  it('defines every var(--...) referenced in component and style CSS', () => {
    const cssFiles = walk('src', (f) => f.endsWith('.css'));
    const codeFiles = walk('src', (f) => /\.(ts|tsx)$/.test(f) && !f.includes('.test.') && !f.includes('.stories.'));

    const defined = new Set<string>();
    for (const file of cssFiles) {
      const content = fs.readFileSync(file, 'utf8');
      for (const m of content.matchAll(/(--[a-zA-Z0-9-]+)\s*:/g)) defined.add(m[1]);
    }
    for (const file of codeFiles) {
      const content = fs.readFileSync(file, 'utf8');
      for (const m of content.matchAll(/['"`](--[a-zA-Z0-9-]+)['"`]\s*:/g)) defined.add(m[1]);
      for (const m of content.matchAll(/setProperty\(\s*['"`](--[a-zA-Z0-9-]+)['"`]/g)) defined.add(m[1]);
      for (const m of content.matchAll(/['"`](--[a-zA-Z0-9-]+)['"`]\s*,/g)) defined.add(m[1]);
    }
    // Dynamic runtime variables set via computed keys or inline layout scripts.
    for (const runtimeVar of [
      '--sm-top',
      '--sm-timeline',
      '--notch-across',
      '--notch-along',
      '--dialog-origin',
      '--fillet-l',
      '--fillet-r',
      '--fillet-t',
      '--fillet-b',
      '--join-tl-x',
      '--join-tr-x',
      '--join-tr-y',
      '--join-bl-x',
      '--join-br-x',
      '--join-br-y',
      '--goo-filter',
      '--sc-bar-height',
    ]) {
      defined.add(runtimeVar);
    }

    const undefinedRefs: string[] = [];
    for (const file of cssFiles) {
      const lines = fs.readFileSync(file, 'utf8').split('\n');
      lines.forEach((line, index) => {
        for (const m of line.matchAll(/var\(\s*(--[a-zA-Z0-9-]+)/g)) {
          if (!defined.has(m[1])) {
            undefinedRefs.push(file + ':' + (index + 1) + ': ' + m[1]);
          }
        }
      });
    }

    expect(undefinedRefs).toEqual([]);
  });
});
