import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * A postal address. Canonical shared shape -- see com.walmart.seller.core.model.Address's Javadoc
 * (seller-api-core) for the full rationale and per-field examples.
 */
export type AddressShippingManagement = {
  addressLine1?: string;
  addressLine2?: string;
  /** Third address line. */
  addressLine3?: string;
  city?: string;
  /**
   * State, province, or region. Free-form text to accommodate different naming conventions across
   * countries.
   */
  stateOrRegion?: string;
  /** County. */
  county?: string;
  /** District. */
  district?: string;
  /** ISO country code. */
  countryCode?: string;
  postalCode?: string;
  /** Contact phone number. */
  telephoneNo?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressShippingManagementSchema: Schema<AddressShippingManagement> =
  s.object<AddressShippingManagement>(
    {
      addressLine1: s.optional(s.string()),
      addressLine2: s.optional(s.string()),
      addressLine3: s.optional(s.string()),
      city: s.optional(s.string()),
      stateOrRegion: s.optional(s.string()),
      county: s.optional(s.string()),
      district: s.optional(s.string()),
      countryCode: s.optional(s.string()),
      postalCode: s.optional(s.string()),
      telephoneNo: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
