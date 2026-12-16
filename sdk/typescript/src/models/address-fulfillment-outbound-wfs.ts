import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddressFulfillmentOutboundWfs = {
  name: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  stateOrRegion: string;
  postalCode: string;
  /** @default "US" */
  countryCode?: string;
  phone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const addressFulfillmentOutboundWfsProperties: s.Shape<AddressFulfillmentOutboundWfs> = {
  name: s.string(),
  addressLine1: s.string(),
  addressLine2: s.optional(s.string()),
  city: s.string(),
  stateOrRegion: s.string(),
  postalCode: s.string(),
  countryCode: s.defaulted(s.string(), "US"),
  phone: s.optional(s.string()),
};

export const addressFulfillmentOutboundWfsInternalSchema: Schema<AddressFulfillmentOutboundWfs> =
  s.object<AddressFulfillmentOutboundWfs>(addressFulfillmentOutboundWfsProperties, {
    additionalProperties: s.json(),
  });

export const addressFulfillmentOutboundWfsSchema: Schema<AddressFulfillmentOutboundWfs> = s.lazySchema(() =>
  s.object<AddressFulfillmentOutboundWfs>(
    {
      ...addressFulfillmentOutboundWfsProperties,
      name: s.string().check(s.maxLength(50)),
      addressLine1: s.string().check(s.maxLength(60)),
      addressLine2: s.optional(s.string().check(s.maxLength(60))),
      city: s.string().check(s.maxLength(50)),
      stateOrRegion: s.string().check(s.maxLength(50)),
      postalCode: s.string().check(s.maxLength(20)),
      countryCode: s.defaulted(s.string().check(s.maxLength(2)), "US"),
      phone: s.optional(s.string().check(s.maxLength(20))),
    },
    { additionalProperties: s.json() },
  ),
);
