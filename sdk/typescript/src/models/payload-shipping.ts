import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ineligibleRateSchema, type IneligibleRate } from "./ineligible-rate.js";
import { rateSchema, type Rate } from "./rate.js";

export type PayloadShipping = {
  rates?: Rate[];
  ineligibleRates?: IneligibleRate[];
  /**
   * Opaque token to be passed back on subsequent purchaseShipment or getAdditionalInputs calls to
   * identify this rate quote session.
   */
  requestToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const payloadShippingSchema: Schema<PayloadShipping> = s.object<PayloadShipping>(
  {
    rates: s.optional(s.array(s.lazy(() => rateSchema))),
    ineligibleRates: s.optional(s.array(s.lazy(() => ineligibleRateSchema))),
    requestToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
