import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CarrierShipping = {
  id: string;
  /**
   * Carrier display name. Walmart-specific enum-widening for internally-fulfilled carriers (e.g.
   * WALMART_GROUND) is captured by leaving this as a free string rather than a closed enum.
   */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const carrierShippingSchema: Schema<CarrierShipping> = s.object<CarrierShipping>(
  {
    id: s.string(),
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
