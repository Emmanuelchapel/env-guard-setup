import type { MessageDetail, MessageStatus } from '../../../types/index.js';

/** Icon lookup keyed by the lowercased message status. */
export type StatusIcons = Record<string, string>;

export interface DisplayMessageInput {
  status: MessageStatus;
  title: string;
  details?: MessageDetail[];
  actions?: string[];
}
