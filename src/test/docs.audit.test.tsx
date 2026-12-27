import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { MAESTRO_TOKENS } from '../styles/tokens.generated';

function exportedComponentNames(entryPath: string): string[] {
  const source = fs.readFileSync(entryPath, 'utf8');
  const names: string[] = [];
  for (const match of source.matchAll(/exports+{([^}]+)}/g)) {
    for (const part of match[1].split(',')) {
      const trimmed = part.trim();
      if (!trimmed || trimmed.startsWith('type ')) continue;
      const name = trimmed.split(/s+ass+/)[0].trim();
      if (/^[A-Z]/.test(name) && !/^MASK_/.test(name)) names.push(name);
    }
  }
  return names;
}

describe('docs synchronization (#245)', () => {
  it('documents every exported atom, molecule and organism in docs/COMPONENTS.md', () => {
    const catalog = fs.readFileSync('docs/COMPONENTS.md', 'utf8');
    const missing: string[] = [];
    for (const entry of [
      'src/components/01-atoms/index.ts',
      'src/components/02-molecules/index.ts',
      'src/components/03-organisms/index.ts',
    ]) {
      for (const name of exportedComponentNames(entry)) {
        if (!new RegExp(`\\b${name}\\b`).test(catalog)) {
          missing.push(`${entry}: ${name}`);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it('keeps public token count in READMEs and docs aligned with MAESTRO_TOKENS', () => {
    const count = String(MAESTRO_TOKENS.length);
    for (const file of ['README.md', 'README.es.md', 'README.zh.md', 'docs/TOKENS.md', 'docs/RELEASE_V1.md']) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content, file + ' should mention ' + count).toContain(count);
    }
  });
});
