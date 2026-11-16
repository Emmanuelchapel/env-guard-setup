const statusIcons = {
    success: '✓',
    info: 'ℹ',
    warning: '⚠',
    error: '✗',
    failed: '✗',
};

const getStatusIcon = (status) => statusIcons[status?.toLowerCase()] ?? '•';

const display_message = ({ title, status, details = [], actions = [] }) => {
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