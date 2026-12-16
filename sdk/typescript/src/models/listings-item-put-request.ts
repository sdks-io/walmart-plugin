import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { Requirements, requirementsSchema } from "./requirements.js";

/** The product type and attributes to use when creating or fully updating a listings item. */
export type ListingsItemPutRequest = {
  /** Walmart product type for the listing. */
  productType: string;
  /** Type of listing information to submit. @default Requirements.Listing */
  requirements?: Requirements;
  /**
   * Product attributes for the listing, formatted according to the product type definition schema.
   */
  attributes: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listingsItemPutRequestSchema: Schema<ListingsItemPutRequest> = s.object<ListingsItemPutRequest>(
  {
    productType: s.string(),
    requirements: s.defaulted(requirementsSchema, Requirements.Listing),
    attributes: s.record(s.string(), s.unknown()),
  },
  { additionalProperties: s.json() },
);
