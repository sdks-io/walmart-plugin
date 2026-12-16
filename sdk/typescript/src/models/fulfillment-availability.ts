import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fulfillmentChannelCodeSchema, type FulfillmentChannelCode } from "./fulfillment-channel-code.js";

/** Fulfillment availability information for a listing. */
export type FulfillmentAvailability = {
  /** Fulfillment channel code for the listing. */
  fulfillmentChannelCode?: FulfillmentChannelCode;
  /** Quantity of the listing available for fulfillment. */
  quantity?: number;
  /** Lead time to deploy, expressed as an ISO 8601 duration. */
  leadTimeToDeploy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const fulfillmentAvailabilityProperties: s.Shape<FulfillmentAvailability> = {
  fulfillmentChannelCode: s.optional(s.lazy(() => fulfillmentChannelCodeSchema)),
  quantity: s.optional(s.int()),
  leadTimeToDeploy: s.optional(s.string()),
};

export const fulfillmentAvailabilityInternalSchema: Schema<FulfillmentAvailability> =
  s.object<FulfillmentAvailability>(fulfillmentAvailabilityProperties, { additionalProperties: s.json() });

export const fulfillmentAvailabilitySchema: Schema<FulfillmentAvailability> = s.lazySchema(() =>
  s.object<FulfillmentAvailability>(
    {
      ...fulfillmentAvailabilityProperties,
      quantity: s.optional(s.int().check(s.gte(0))),
    },
    { additionalProperties: s.json() },
  ),
);
