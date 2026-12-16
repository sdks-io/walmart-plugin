import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Postal address associated with the order. */
export type AddressOrders = {
  /** Recipient name for the shipping address. */
  name?: string;
  /** First line of the shipping address. */
  addressLine1?: string;
  /** Second line of the shipping address, when provided. */
  addressLine2?: string;
  /** City of the shipping address. */
  city?: string;
  /** State or region of the shipping address. */
  state?: string;
  /** Postal code of the shipping address. */
  postalCode?: string;
  /** Country of the shipping address. @default "US" */
  country?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressOrdersSchema: Schema<AddressOrders> = s.object<AddressOrders>(
  {
    name: s.optional(s.string()),
    addressLine1: s.optional(s.string()),
    addressLine2: s.optional(s.string()),
    city: s.optional(s.string()),
    state: s.optional(s.string()),
    postalCode: s.optional(s.string()),
    country: s.defaulted(s.string(), "US"),
  },
  { additionalProperties: s.json() },
);
