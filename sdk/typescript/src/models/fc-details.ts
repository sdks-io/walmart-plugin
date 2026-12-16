import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Country the template applies to (international templates). Response only. The fulfillment center
 * IDs that AFS also carries here are deliberately not exposed -- see the OPEN DISCUSSION note above
 * `ShippingTemplate`.
 */
export type FcDetails = {
  /** Country name. Examples: India, China, HongKong. */
  countryName?: string;
  /** ISO country code. Examples: IN, CN, HK, US. */
  isoCountryCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fcDetailsSchema: Schema<FcDetails> = s.object<FcDetails>(
  {
    countryName: s.optional(s.string()),
    isoCountryCode: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
