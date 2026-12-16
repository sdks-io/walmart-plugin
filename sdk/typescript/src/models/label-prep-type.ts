import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Labeling requirement for the shipment (upstream `LabelPrepType`). NOTE : upstream renamed the
 * first value from `NO_LABEL` to `SELLER_LABEL` -- same meaning (seller supplies their own label),
 * clearer name.
 */
export const LabelPrepType = {
  SellerLabel: "SELLER_LABEL",
  WalmartLabel: "WALMART_LABEL",
} as const;
export type LabelPrepType = (typeof LabelPrepType)[keyof typeof LabelPrepType] | (string & {});

export const labelPrepTypeSchema: EnumSchema<LabelPrepType> = s.enumOf<LabelPrepType>(LabelPrepType);
