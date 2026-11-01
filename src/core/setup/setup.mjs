import create_env_file from '../modules/env_file.mjs';
import create_gitignore_file from '../modules/gitignore_file.mjs';
import create_message from '../util/message/create_message.mjs';
import messages from '../util/message/message.mjs';

const setup = (file_path, configFiles) => {
  if (!file_path) {
    throw new TypeError('A file path is required.');
  }

  if (!Array.isArray(configFiles?.files)) {
    throw new TypeError('configFiles.files must be an array.');
  }

  const { files } = configFiles;
  if (files.length > 2) {
    return create_message({ details: [messages.fileconfigError] });
  }

  const details = [];
  const actions = [];

  if (files.includes('.env')) {
    details.push(create_env_file(file_path) ? messages.envCreated : messages.envExists);
  }

  if (files.includes('.gitignore')) {
    const result = create_gitignore_file(file_path);
    details.push(result.created ? messages.gitignoreCreated : messages.gitignoreExist);

    if (result.Protected) {
      details.push(messages.envProtected);
    } else {
      details.push(messages.envNotProtected);
      actions.push(messages.envNotProtected.action);
    }
  }

  return create_message({ details, actions });
};

export default setup;
