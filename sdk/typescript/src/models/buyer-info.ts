import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Buyer name, email address, and anonymized phone number. */
export type BuyerInfo = {
  /** Purchase order identifier assigned by Walmart. */
  purchaseOrderId?: string;
  /** Name of the buyer associated with the order. */
  buyerName?: string;
  /** Email address of the buyer associated with the order. */
  buyerEmail?: string;
  /** Buyer phone number with only the last four digits visible. All other digits are hidden. */
  buyerPhoneAnonymized?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const buyerInfoProperties: s.Shape<BuyerInfo> = {
  purchaseOrderId: s.optional(s.string()),
  buyerName: s.optional(s.string()),
  buyerEmail: s.optional(s.string()),
  buyerPhoneAnonymized: s.optional(s.string()),
};

export const buyerInfoInternalSchema: Schema<BuyerInfo> = s.object<BuyerInfo>(buyerInfoProperties, {
  additionalProperties: s.json(),
});

export const buyerInfoSchema: Schema<BuyerInfo> = s.lazySchema(() =>
  s.object<BuyerInfo>(
    {
      ...buyerInfoProperties,
      buyerEmail: s.optional(s.string().check(s.email())),
    },
    { additionalProperties: s.json() },
  ),
);
