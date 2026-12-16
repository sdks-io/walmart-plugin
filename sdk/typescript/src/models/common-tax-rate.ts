import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Contains the type and rate of tax. */
export type CommonTaxRate = {
  /** Rate of cess tax. */
  cessRate?: number;
  /** Rate of gst tax. */
  gstRate?: number;
  /** Type of tax. Possible values: `CGST`, `SGST`, `IGST`, `TOTAL_TAX`. */
  taxType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonTaxRateProperties: s.Shape<CommonTaxRate> = {
  cessRate: s.optional(s.float64()),
  gstRate: s.optional(s.float64()),
  taxType: s.optional(s.string()),
};

export const commonTaxRateInternalSchema: Schema<CommonTaxRate> = s.object<CommonTaxRate>(
  commonTaxRateProperties,
  { additionalProperties: s.json() },
);

export const commonTaxRateSchema: Schema<CommonTaxRate> = s.lazySchema(() =>
  s.object<CommonTaxRate>(
    {
      ...commonTaxRateProperties,
      taxType: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
    },
    { additionalProperties: s.json() },
  ),
);
