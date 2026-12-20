import { build } from 'vite';
import { readFileSync, mkdtempSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { describe, it, expect } from 'vitest';

describe('production build', () => {
  it('built index references /bdam-concept/ assets', async () => {
    const outDir = mkdtempSync(join(tmpdir(), 'bdam-build-'));
    // Build exactly as the deploy does: the test runner's NODE_ENV=test would otherwise embed dev file paths.
    const env = process.env.NODE_ENV;
    process.env.NODE_ENV = 'production';
    try {
      await build({ mode: 'production', logLevel: 'silent', build: { outDir, emptyOutDir: true } });
    } finally {
      process.env.NODE_ENV = env;
    }
    const html = readFileSync(join(outDir, 'index.html'), 'utf8');
    expect(html).toContain('/bdam-concept/assets/');
    expect(html).toMatch(/<link rel="icon"[^>]+href="\/bdam-concept\/favicon\.svg"/);
    expect(existsSync(join(outDir, 'favicon.svg'))).toBe(true);
    const js = readdirSync(join(outDir, 'assets')).filter((f) => /\.(js|css)$/.test(f)).map((f) => readFileSync(join(outDir, 'assets', f), 'utf8')).join('');
    // The company the concept was made for is never named; its name is encoded so this file doesn't name it either.
    expect((html + js).toLowerCase()).not.toContain(atob('bHVsdWxlbW9u'));
  }, 120_000);
});
