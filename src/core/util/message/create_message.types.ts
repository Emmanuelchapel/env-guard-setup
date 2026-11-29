import type { MessageDetail, OverallStatus } from '../../../types/index.js';

export interface CreateMessageInput {
  details?: MessageDetail[];
  actions?: string[];
}

/** The result passed to the display module and returned by setup. */
export interface ConfigurationResult {
  status: OverallStatus;
  title: string;
  details: MessageDetail[];
  actions: string[];
}
