import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  compressionAlgorithmFeedsSchema,
  type CompressionAlgorithmFeeds,
} from "./compression-algorithm-feeds.js";

export type FeedDocument = {
  /** Unique identifier for this feed result document */
  feedDocumentId: string;
  /** Pre-signed URL to download the document (valid 15 minutes) — do not log */
  url: string;
  /** Compression applied to the document; decompress before parsing if present */
  compressionAlgorithm?: CompressionAlgorithmFeeds;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const feedDocumentProperties: s.Shape<FeedDocument> = {
  feedDocumentId: s.string(),
  url: s.string(),
  compressionAlgorithm: s.optional(s.lazy(() => compressionAlgorithmFeedsSchema)),
};

export const feedDocumentInternalSchema: Schema<FeedDocument> = s.object<FeedDocument>(
  feedDocumentProperties,
  { additionalProperties: s.json() },
);

export const feedDocumentSchema: Schema<FeedDocument> = s.lazySchema(() =>
  s.object<FeedDocument>(
    {
      ...feedDocumentProperties,
      url: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
