/** Result of checking the .env file for empty variable values. */
export interface EnvValidationResult {
  success: boolean;
  missing: string[];
}
