import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The seller's contact information. */
export type CommonContactInformation = {
  /** The email address. */
  email?: string;
  /** The contact's name. */
  name: string;
  /** The phone number. */
  phoneNumber: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonContactInformationProperties: s.Shape<CommonContactInformation> = {
  email: s.optional(s.string()),
  name: s.string(),
  phoneNumber: s.string(),
};

export const commonContactInformationInternalSchema: Schema<CommonContactInformation> =
  s.object<CommonContactInformation>(commonContactInformationProperties, { additionalProperties: s.json() });

export const commonContactInformationSchema: Schema<CommonContactInformation> = s.lazySchema(() =>
  s.object<CommonContactInformation>(
    {
      ...commonContactInformationProperties,
      email: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
      name: s.string().check(s.minLength(1), s.maxLength(50)),
      phoneNumber: s.string().check(s.minLength(1), s.maxLength(20)),
    },
    { additionalProperties: s.json() },
  ),
);
