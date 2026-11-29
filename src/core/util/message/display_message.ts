import type { DisplayMessageInput, StatusIcons } from './display_message.types.js';

const statusIcons: StatusIcons = {
  success: '✓',
  info: 'ℹ',
  warning: '⚠',
  error: '✗',
  failed: '✗',
};

const getStatusIcon = (status: string | undefined): string =>
  statusIcons[status?.toLowerCase() ?? ''] ?? '•';

const display_message = ({ title, status, details = [], actions = [] }: DisplayMessageInput): void => {
  const lines = [`${getStatusIcon(status)} ${title}`, '', '─'.repeat(40)];

  for (const detail of details) {
    const icon = getStatusIcon(detail?.status);
    const messageLines = `${detail?.message ?? ''}`.split('\n');
    lines.push(...messageLines.map((message) => `  ${icon} ${message}`));
  }

  if (actions.length > 0) {
    lines.push('', 'Next steps:');
    lines.push(...actions.map((action) => `  → ${action}`));
  }

  console.log(lines.join('\n'));
};

export default display_message;
