/**
 * Shared types used across more than one module.
 * Module-specific types live next to the module that owns them.
 */

/** Status displayed for an individual message. */
export type MessageStatus = 'success' | 'info' | 'warning' | 'error' | 'Failed';

/** Status calculated from a collection of messages. */
export type OverallStatus = 'success' | 'warning' | 'error' | 'Failed';

export interface Message {
  status: MessageStatus;
  message: string;
}

export interface ActionableMessage extends Message {
  action: string;
}

export type MessageDetail = Message | ActionableMessage;

/** File operations supported by the file system helper. */
export type FileOperation = 'Read' | 'Write';
