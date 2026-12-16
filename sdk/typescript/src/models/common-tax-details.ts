import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonCurrencyInternalSchema,
  commonCurrencySchema,
  type CommonCurrency,
} from "./common-currency.js";
import { commonTaxRateInternalSchema, commonTaxRateSchema, type CommonTaxRate } from "./common-tax-rate.js";

/** Information used to determine the tax compliance. */
export type CommonTaxDetails = {
  /** The type and amount of currency. */
  declaredValue?: CommonCurrency;
  /** Harmonized System of Nomenclature code. */
  hsnCode?: string;
  /** List of tax rates. */
  taxRates?: CommonTaxRate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonTaxDetailsProperties: s.Shape<CommonTaxDetails> = {
  declaredValue: s.optional(s.lazy(() => commonCurrencyInternalSchema)),
  hsnCode: s.optional(s.string()),
  taxRates: s.optional(s.array(s.lazy(() => commonTaxRateInternalSchema))),
};

export const commonTaxDetailsInternalSchema: Schema<CommonTaxDetails> = s.object<CommonTaxDetails>(
  commonTaxDetailsProperties,
  { additionalProperties: s.json() },
);

export const commonTaxDetailsSchema: Schema<CommonTaxDetails> = s.lazySchema(() =>
  s.object<CommonTaxDetails>(
    {
      ...commonTaxDetailsProperties,
      declaredValue: s.optional(s.lazy(() => commonCurrencySchema)),
      hsnCode: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
      taxRates: s.optional(s.array(s.lazy(() => commonTaxRateSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
