import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current processing status of the feed */
export const ProcessingStatusFeeds = {
  Received: "RECEIVED",
  InProgress: "IN_PROGRESS",
  Done: "DONE",
  Error: "ERROR",
} as const;
export type ProcessingStatusFeeds =
  | (typeof ProcessingStatusFeeds)[keyof typeof ProcessingStatusFeeds]
  | (string & {});

export const processingStatusFeedsSchema: EnumSchema<ProcessingStatusFeeds> =
  s.enumOf<ProcessingStatusFeeds>(ProcessingStatusFeeds);
