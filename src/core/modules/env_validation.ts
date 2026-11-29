// This module validates/checks for empty environment variable values.
import dotenv from 'dotenv';
import file_system from '../util/file_system/file_system.js';
import type { EnvValidationResult } from './env_validation.types.js';

const env_validator = (path: string): EnvValidationResult => {
  // Store the keys of environment variables with empty values.
  const missing: string[] = [];

  // Read the env file and parse it.
  const env_content = file_system(`${path}.env`, 'Read');
  const env_variable = dotenv.parse(env_content);

  for (const [key, value] of Object.entries(env_variable)) {
    if (value.trim() === '') {
      missing.push(key);
    }
  }

  return {
    success: missing.length === 0,
    missing,
  };
};

export default env_validator;
