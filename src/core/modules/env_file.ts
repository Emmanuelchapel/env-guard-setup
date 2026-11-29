// This module is responsible for creating the env file if it does not exist.
import { existsSync } from 'node:fs';
import file_system from '../util/file_system/file_system.js';
import type { CreateEnvFileResult } from './env_file.types.js';

const create_env_file = (file_path: string): CreateEnvFileResult => {
  const do_env_exist = existsSync(`${file_path}.env`);

  if (!do_env_exist) {
    file_system(`${file_path}.env`, 'Write', '# Your environment variables goes hear');
    return true;
  }

  return false;
};

export default create_env_file;
