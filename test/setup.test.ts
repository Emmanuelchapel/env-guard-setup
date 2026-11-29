import { afterEach, describe, expect, it } from 'vitest';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import setup from '../src/core/setup/setup.js';

const temporaryDirectories: string[] = [];

const createTemporaryDirectory = (): string => {
  const directory = mkdtempSync(path.join(tmpdir(), 'env-guard-'));
  temporaryDirectories.push(directory);
  return `${directory}${path.sep}`;
};

afterEach(() => {
  for (const directory of temporaryDirectories.splice(0)) {
    rmSync(directory, { recursive: true, force: true });
  }
});

describe('setup', () => {
  it('creates the configured .env and .gitignore files', () => {
    const filePath = createTemporaryDirectory();

    const result = setup({ path: filePath, files: ['.env', '.gitignore'] });

    expect(existsSync(path.join(filePath, '.env'))).toBe(true);
    expect(readFileSync(path.join(filePath, '.gitignore'), 'utf8')).toContain('.env');
    expect(result.status).toBe('success');
  });

  it('warns when an existing .gitignore does not protect .env', () => {
    const filePath = createTemporaryDirectory();
    writeFileSync(path.join(filePath, '.gitignore'), 'node_modules\n');

    const result = setup({ path: filePath, files: ['.gitignore'] });

    expect(result.status).toBe('warning');
    expect(result.actions).toContain('Add .env to .gitignore.');
  });

  it('returns a configuration error when more than two files are requested', () => {
    const result = setup({
      path: createTemporaryDirectory(),
      files: ['.env', '.gitignore', 'other'],
    });

    expect(result.status).toBe('error');
    expect(result.details[0].message).toContain('not be more than two files');
  });
});
