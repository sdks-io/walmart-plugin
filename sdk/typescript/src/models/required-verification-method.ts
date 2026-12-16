import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Identification method required at delivery. `NONE` indicates no verification method. */
export const RequiredVerificationMethod = {
  None: "NONE",
  DriversLicense: "DRIVERS_LICENSE",
  Passport: "PASSPORT",
  GovernmentId: "GOVERNMENT_ID",
} as const;
export type RequiredVerificationMethod =
  | (typeof RequiredVerificationMethod)[keyof typeof RequiredVerificationMethod]
  | (string & {});

export const requiredVerificationMethodSchema: EnumSchema<RequiredVerificationMethod> =
  s.enumOf<RequiredVerificationMethod>(RequiredVerificationMethod);
