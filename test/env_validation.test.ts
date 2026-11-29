import { afterEach, describe, expect, it } from 'vitest';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import env_validator from '../src/core/modules/env_validation.js';

const temporaryDirectories: string[] = [];

/** Creates a directory containing a .env file and returns its path prefix. */
const createEnvDirectory = (content: string): string => {
  const directory = mkdtempSync(path.join(tmpdir(), 'env-guard-'));
  temporaryDirectories.push(directory);
  writeFileSync(path.join(directory, '.env'), content, 'utf-8');

  return `${directory}${path.sep}`;
};

afterEach(() => {
  for (const directory of temporaryDirectories.splice(0)) {
    rmSync(directory, { recursive: true, force: true });
  }
});

describe('env_validator test', () => {
  it('passes when every enviroment variable has a value', () => {
    const pathPrefix = createEnvDirectory('API_URL=https://example.com');

    expect(env_validator(pathPrefix)).toEqual({
      success: true,
      missing: [],
    });
  });

  it('reports variables with empty values', () => {
    const pathPrefix = createEnvDirectory('API_URL=');

    expect(env_validator(pathPrefix)).toEqual({
      success: false,
      missing: ['API_URL'],
    });
  });
});
