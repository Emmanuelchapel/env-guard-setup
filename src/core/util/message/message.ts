import type { Messages } from './message.types.js';

const messages: Messages = {
  envCreated: {
    status: 'success',
    message: '.env file created successfully.',
  },

  envExists: {
    status: 'info',
    message: '.env file already exists.',
  },

  gitignoreCreated: {
    status: 'success',
    message: '.gitignore file created successfully.',
  },

  gitignoreExist: {
    status: 'success',
    message: '.gitignore file already exists.',
  },

  envProtected: {
    status: 'success',
    message: '.env is protected by .gitignore.',
  },

  envNotProtected: {
    status: 'warning',
    message: '.env is not protected by .gitignore.',
    action: 'Add .env to .gitignore.',
  },

  envError: {
    status: 'error',
    message: 'Failed to configure the .env file.',
    action: 'Check file permissions and try again.',
  },

  fileconfigError: {
    status: 'error',
    message: 'The configured files should not be more than two files.',
  },

  validationError: {
    missingVariable: (variables: string[] = []) => {
      const message = variables
        .map((variable) => `Missing: ${variable}`)
        .join('\n');

      return {
        status: 'Failed',
        message,
        action: 'Please check the .env file and add the missing variables a value..',
      };
    },
  },
};

export default messages;
