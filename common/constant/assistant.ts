/**
 * Limits for the cmd+k assistant. Shared by the palette (to stop the visitor
 * early) and `/api/chat` (to enforce them), so the two can't drift.
 */

/** Longest single question a visitor can send. */
export const MAX_QUESTION_LENGTH = 500

/** Longest assistant answer the route will accept back in the history. */
export const MAX_ANSWER_LENGTH = 4000

/** Messages kept per conversation, both sides: three questions + answers. */
export const MAX_MESSAGES = 6
