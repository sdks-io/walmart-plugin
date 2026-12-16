import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Seller feedback information, including the percentage of positive feedback and total number of
 * ratings.
 */
export type SellerFeedbackType = {
  /** Percentage of positive feedback for the seller during the past 365 days. */
  sellerPositiveFeedbackRating?: number;
  /** Number of ratings received for the seller. */
  feedbackCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sellerFeedbackTypeSchema: Schema<SellerFeedbackType> = s.object<SellerFeedbackType>(
  {
    sellerPositiveFeedbackRating: s.optional(s.float64()),
    feedbackCount: s.int(),
    _keysMap: {
      sellerPositiveFeedbackRating: "SellerPositiveFeedbackRating",
      feedbackCount: "FeedbackCount",
    },
  },
  { additionalProperties: s.json() },
);
