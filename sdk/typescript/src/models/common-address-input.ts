import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Specific details to identify a place (input variant — phone required). */
export type CommonAddressInput = {
  /** Street address information. */
  addressLine1: string;
  /** Additional street address information. */
  addressLine2?: string;
  /** The city. */
  city: string;
  /** The name of the business. */
  companyName?: string;
  /** The country code in two-character ISO 3166-1 alpha-2 format. */
  countryCode: string;
  /** The district or county. */
  districtOrCounty?: string;
  /** The email address. */
  email?: string;
  /** The name of the individual who is the primary contact. */
  name: string;
  /** The phone number. */
  phoneNumber: string;
  /** The postal code. */
  postalCode: string;
  /** The state or province code. */
  stateOrProvinceCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonAddressInputProperties: s.Shape<CommonAddressInput> = {
  addressLine1: s.string(),
  addressLine2: s.optional(s.string()),
  city: s.string(),
  companyName: s.optional(s.string()),
  countryCode: s.string(),
  districtOrCounty: s.optional(s.string()),
  email: s.optional(s.string()),
  name: s.string(),
  phoneNumber: s.string(),
  postalCode: s.string(),
  stateOrProvinceCode: s.optional(s.string()),
};

export const commonAddressInputInternalSchema: Schema<CommonAddressInput> = s.object<CommonAddressInput>(
  commonAddressInputProperties,
  { additionalProperties: s.json() },
);

export const commonAddressInputSchema: Schema<CommonAddressInput> = s.lazySchema(() =>
  s.object<CommonAddressInput>(
    {
      ...commonAddressInputProperties,
      addressLine1: s.string().check(s.minLength(1), s.maxLength(180)),
      addressLine2: s.optional(s.string().check(s.minLength(1), s.maxLength(60))),
      city: s.string().check(s.minLength(1), s.maxLength(30)),
      companyName: s.optional(s.string().check(s.minLength(1), s.maxLength(50))),
      countryCode: s.string().check(s.minLength(2), s.maxLength(2), s.pattern("^[A-Z]{2}$")),
      districtOrCounty: s.optional(s.string().check(s.minLength(1), s.maxLength(50))),
      email: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
      name: s.string().check(s.minLength(1), s.maxLength(50)),
      phoneNumber: s.string().check(s.minLength(1), s.maxLength(20)),
      postalCode: s.string().check(s.minLength(1), s.maxLength(32)),
      stateOrProvinceCode: s.optional(s.string().check(s.minLength(1), s.maxLength(64))),
    },
    { additionalProperties: s.json() },
  ),
);
