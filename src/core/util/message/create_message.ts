// Helper function to create a configuration result message.
import type { ConfigurationResult, CreateMessageInput } from './create_message.types.js';

const create_message = ({
  details = [],
  actions = [],
}: CreateMessageInput): ConfigurationResult => {
  const hasErrors = details.some((item) => item.status === 'error');
  const hasWarnings = details.some((item) => item.status === 'warning');
  const hasFailed = details.some((item) => item.status === 'Failed');

  return {
    status: hasErrors ? 'error' : hasWarnings ? 'warning' : hasFailed ? 'Failed' : 'success',
    title: hasErrors
      ? '[ENV] Configuration completed with errors.'
      : hasWarnings
        ? '[ENV] Configuration completed with warnings.'
        : hasFailed
          ? '[ENV] Configuration Failed: Missing required environment variable value.'
          : '[ENV] Configuration completed successfully.',
    details,
    actions,
  };
};

export default create_message;
