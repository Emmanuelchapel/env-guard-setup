import type { FileOperation } from '../../../types/index.js';

/** Read and write helpers exposed by the file system module. */
export interface FileSystem {
  (filePath: string, operation: 'Read'): string;
  (filePath: string, operation: 'Write', content: string): void;
  (filePath: string, operation: FileOperation, content?: string): string | void;
}

export type FileSystemOperation = FileOperation;
