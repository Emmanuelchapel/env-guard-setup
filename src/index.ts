import setup from './core/setup/setup.js';
import display_message from './core/util/message/display_message.js';
import type { EnvGuardSetup } from './index.types.js';

const env_guard_setup: EnvGuardSetup = (config) => {
  // Invoke the setup function.
  const result = setup(config);
  // Invoke the display message function.
  display_message(result);
};

export default env_guard_setup;

export type { EnvGuardSetup } from './index.types.js';
export type { SetupConfig, SetupResult } from './core/setup/setup.types.js';
export type { EnvValidationResult } from './core/modules/env_validation.types.js';
export type { ConfigurationResult } from './core/util/message/create_message.types.js';
export type { MessageDetail, MessageStatus, OverallStatus } from './types/index.js';
