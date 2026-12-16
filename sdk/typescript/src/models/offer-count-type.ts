import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fulfillmentChannelTypeSchema, type FulfillmentChannelType } from "./fulfillment-channel-type.js";

/** Total number of offers for the specified condition and fulfillment channel. */
export type OfferCountType = {
  /** Indicates the item condition. Examples include New, Restored, and Pre-Owned. */
  condition?: string;
  /** Indicates whether the item is fulfilled by the seller or by Walmart Fulfillment Services. */
  fulfillmentChannel?: FulfillmentChannelType;
  /**
   * Number of offers in the specified fulfillment channel that meet the specified item condition.
   */
  offerCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offerCountTypeSchema: Schema<OfferCountType> = s.object<OfferCountType>(
  {
    condition: s.optional(s.string()),
    fulfillmentChannel: s.optional(s.lazy(() => fulfillmentChannelTypeSchema)),
    offerCount: s.optional(s.int()),
    _keysMap: {
      offerCount: "OfferCount",
    },
  },
  { additionalProperties: s.json() },
);
