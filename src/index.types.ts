import type { SetupConfig } from './core/setup/setup.types.js';

/** Signature of the package's default export. */
export type EnvGuardSetup = (config: SetupConfig) => void;
