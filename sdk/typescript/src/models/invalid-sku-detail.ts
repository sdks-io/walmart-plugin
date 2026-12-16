import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  prepInstructionsErrorReasonSchema,
  type PrepInstructionsErrorReason,
} from "./prep-instructions-error-reason.js";

/** A requested seller SKU that could not be resolved, with the reason. */
export type InvalidSkuDetail = {
  sellerSku?: string;
  /** The reason a requested seller SKU or ASIN could not be resolved. */
  errorReason?: PrepInstructionsErrorReason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidSkuDetailSchema: Schema<InvalidSkuDetail> = s.object<InvalidSkuDetail>(
  {
    sellerSku: s.optional(s.string()),
    errorReason: s.optional(s.lazy(() => prepInstructionsErrorReasonSchema)),
  },
  { additionalProperties: s.json() },
);
