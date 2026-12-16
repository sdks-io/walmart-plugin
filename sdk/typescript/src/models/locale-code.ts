import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The locale code constructed from an ISO 639 language code and an ISO 3166-1 alpha-2 country code
 * separated by an underscore. Optional; defaults to `en_US`.
 */
export const LocaleCode = {
  EnUs: "en_US",
  EsMx: "es_MX",
  EsCl: "es_CL",
  EnCa: "en_CA",
} as const;
export type LocaleCode = (typeof LocaleCode)[keyof typeof LocaleCode] | (string & {});

export const localeCodeSchema: EnumSchema<LocaleCode> = s.enumOf<LocaleCode>(LocaleCode);
