import type { ActionableMessage, Message } from '../../../types/index.js';

/** Creates the message returned for missing environment variables. */
export interface MissingVariableMessageFactory {
  (variables?: string[]): ActionableMessage;
}

/** The message catalogue used by the setup flow. */
export interface Messages {
  envCreated: Message;
  envExists: Message;
  gitignoreCreated: Message;
  gitignoreExist: Message;
  envProtected: Message;
  envNotProtected: ActionableMessage;
  envError: ActionableMessage;
  fileconfigError: Message;
  validationError: {
    missingVariable: MissingVariableMessageFactory;
  };
}
