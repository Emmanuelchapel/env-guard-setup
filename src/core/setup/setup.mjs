import create_env_file from '../modules/env_file.mjs';
import create_gitignore_file from '../modules/gitignore_file.mjs';
import create_message from '../util/message/create_message.mjs';
import messages from '../util/message/message.mjs';
import env_validator from '../modules/env_validation.mjs';

const setup = ({path, validate = false, files=[]}) => {
  if (!path) {
    throw new TypeError('A file path is required.');
  }

  if (!Array.isArray(files)) {
    throw new TypeError('files must be an array.');
  }
  //  check if the file array is empty
  if (files.length === 0) 
    throw new Error('the file array is empty')
  //  Destructure the configfile object

  if (files.length > 2) {
    return create_message({ details: [messages.fileconfigError] });
  }

  const details = [];
  const actions = [];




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

  /**
   * this env validator function is invoke or called only 
   *when the validate option is true
   */

  const validate_env = validate ? env_validator(path) : null;

  //  checking if the validation was sucessfull
  if (validate && !validate_env.success) {
    // push a message to the details array

    return create_message({
      details: [messages?.validationError?.missingVariable(validate_env?.missing)],
      actions: [messages?.validationError?.missingVariable(validate_env?.missing).action]
    })

  }




  return create_message({ details, actions });
};

export default setup;
