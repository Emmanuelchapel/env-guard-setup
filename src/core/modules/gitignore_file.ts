// This module creates a .gitignore file if needed.
import { existsSync } from 'node:fs';
import file_system from '../util/file_system/file_system.js';
import type { GitignoreResult } from './gitignore_file.types.js';

const create_gitignore_file = (file_path: string): GitignoreResult => {
  const is_exist = existsSync(`${file_path}.gitignore`);

  if (!is_exist) {
    /** Protect the .env file so it is not pushed to git. */
    file_system(`${file_path}.gitignore`, 'Write', '# Ignore your file here\n.env');
    return { exists: false, created: true, Protected: true };
  }

  return { exists: true, created: false, Protected: gitignore_checker(file_path) };
};

const gitignore_checker = (file_path: string): boolean => {
  const gitignore_file_content = file_system(`${file_path}.gitignore`, 'Read');

  return gitignore_file_content
    .split(/\r?\n/)
    .some((line) => line.trim() === '.env');
};

export default create_gitignore_file;
