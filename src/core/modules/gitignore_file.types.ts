/** Result of creating (or inspecting) the .gitignore file. */
export interface GitignoreResult {
  exists: boolean;
  created: boolean;
  /** Capitalisation is kept to match the existing public result shape. */
  Protected: boolean;
}
