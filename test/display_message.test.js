import { afterEach, describe, expect, it, vi } from 'vitest';
import display_message from '../src/core/util/message/display_message.mjs';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('display_message', () => {
  it('prints a success icon with the details', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});

    display_message({
      status: 'success',
      title: '[ENV] Configuration completed successfully.',
      details: [{ status: 'success', message: '.env file created successfully.' }],
      actions: [],
    });

    expect(log).toHaveBeenCalledWith(
      expect.stringContaining('✓ [ENV] Configuration completed successfully.'),
    );
    expect(log).toHaveBeenCalledWith(
      expect.stringContaining('✓ .env file created successfully.'),
    );
  });

  it('prints an error icon and next steps for failed configuration', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});

    display_message({
      status: 'Failed',
      title: '[ENV] Configuration Failed.',
      details: [{ status: 'Failed', message: 'Missing: API_KEY' }],
      actions: ['Add a value for API_KEY.'],
    });

    expect(log).toHaveBeenCalledWith(
      expect.stringContaining('✗ [ENV] Configuration Failed.'),
    );
    expect(log).toHaveBeenCalledWith(expect.stringContaining('✗ Missing: API_KEY'));
    expect(log).toHaveBeenCalledWith(expect.stringContaining('Next steps:'));
    expect(log).toHaveBeenCalledWith(
      expect.stringContaining('→ Add a value for API_KEY.'),
    );
  });
});
