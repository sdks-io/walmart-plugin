import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { feedProcessingSummarySchema, type FeedProcessingSummary } from "./feed-processing-summary.js";
import { processingStatusFeedsSchema, type ProcessingStatusFeeds } from "./processing-status-feeds.js";

export type Feed = {
  /** Unique identifier for this feed */
  feedId: string;
  /** The type of feed submitted (e.g. LISTINGS_FEED, INVENTORY_FEED) */
  feedType: string;
  /** Marketplace the feed was submitted to (e.g. WALMART_US) */
  marketplaceId?: string;
  /** Timestamp when the feed was received by the server */
  createdAt: Date;
  /** Timestamp when feed processing began; absent until processing starts */
  processingStartedAt?: Date;
  /** Timestamp when feed processing finished; absent until complete */
  processingCompletedAt?: Date;
  /** Current processing status of the feed */
  processingStatus: ProcessingStatusFeeds;
  /**
   * ID of the result document; present only when processingStatus is DONE. Use with GET
   * /v4/feeds/{feed-id}/document.
   */
  resultFeedDocumentId?: string;
  /** Record-level processing counts; present only when processingStatus is DONE */
  feedProcessingSummary?: FeedProcessingSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const feedSchema: Schema<Feed> = s.object<Feed>(
  {
    feedId: s.string(),
    feedType: s.string(),
    marketplaceId: s.optional(s.string()),
    createdAt: s.dateTime(),
    processingStartedAt: s.optional(s.dateTime()),
    processingCompletedAt: s.optional(s.dateTime()),
    processingStatus: processingStatusFeedsSchema,
    resultFeedDocumentId: s.optional(s.string()),
    feedProcessingSummary: s.optional(s.lazy(() => feedProcessingSummarySchema)),
  },
  { additionalProperties: s.json() },
);
