import create_env_file from '../modules/env_file.js';
import create_gitignore_file from '../modules/gitignore_file.js';
import env_validator from '../modules/env_validation.js';
import create_message from '../util/message/create_message.js';
import messages from '../util/message/message.js';
import type { MessageDetail } from '../../types/index.js';
import type { SetupConfig, SetupResult } from './setup.types.js';

const setup = ({ path, validate = false, files = [] }: SetupConfig): SetupResult => {
  if (!path) {
    throw new TypeError('A file path is required.');
  }

  if (!Array.isArray(files)) {
    throw new TypeError('files must be an array.');
  }

  if (files.length === 0) {
    throw new Error('the file array is empty');
  }

  if (files.length > 2) {
    return create_message({ details: [messages.fileconfigError] });
  }

  const details: MessageDetail[] = [];
  const actions: string[] = [];

  if (files.includes('.env')) {
    details.push(create_env_file(path) ? messages.envCreated : messages.envExists);
  }

  if (files.includes('.gitignore')) {
    const result = create_gitignore_file(path);
    details.push(result.created ? messages.gitignoreCreated : messages.gitignoreExist);

    if (result.Protected) {
      details.push(messages.envProtected);
    } else {
      details.push(messages.envNotProtected);
      actions.push(messages.envNotProtected.action);
    }
  }

  /** Validation only runs when the validate option is true. */
  const validate_env = validate ? env_validator(path) : null;

  if (validate && validate_env && !validate_env.success) {
    const missingVariableMessage = messages.validationError.missingVariable(validate_env.missing);

    return create_message({
      details: [missingVariableMessage],
      actions: [missingVariableMessage.action],
    });
  }

  return create_message({ details, actions });
};

export default setup;
