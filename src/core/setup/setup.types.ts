import type { ConfigurationResult } from '../util/message/create_message.types.js';

/** Options accepted by the public setup function. */
export interface SetupConfig {
  /** Directory prefix where .env/.gitignore should be created. */
  path: string;
  /** Validate that every variable in .env has a value. */
  validate?: boolean;
  /** Files to configure; at most two are supported. */
  files?: string[];
}

export type SetupResult = ConfigurationResult;
