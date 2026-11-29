// Helper function to manage files.
import { readFileSync, writeFileSync } from 'node:fs';
import type { FileSystem, FileSystemOperation } from './file_system.types.js';

const file_system = (
  file_path: string,
  operation: FileSystemOperation,
  content?: string
): string | void => {
  // Check for empty input.
  if (!file_path || !operation) return;

  if (operation === 'Write') {
    writeFileSync(file_path, content as string);
    return;
  }

  return readFileSync(file_path, 'utf8');
};

export default file_system as FileSystem;
