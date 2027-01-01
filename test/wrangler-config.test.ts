import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const wranglerConfig = readFileSync(
  fileURLToPath(new URL('../wrangler.jsonc', import.meta.url)),
  'utf8',
)
  .split('\n')
  .filter((line) => !line.trimStart().startsWith('//'))
  .join('\n');

describe('wrangler.jsonc workers.dev exposure', () => {
  it('keeps the production workers.dev route disabled', () => {
    expect(wranglerConfig).toMatch(/^\s*"workers_dev"\s*:\s*false\s*,?\s*(?:\/\/.*)?$/m);
  });

  it('keeps documented version uploads explicitly enabled', () => {
    expect(wranglerConfig).toMatch(/^\s*"preview_urls"\s*:\s*true\s*,?\s*(?:\/\/.*)?$/m);
  });
});
