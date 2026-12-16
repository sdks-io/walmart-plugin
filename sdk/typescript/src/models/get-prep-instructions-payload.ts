import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { asinPrepInstructionsSchema, type AsinPrepInstructions } from "./asin-prep-instructions.js";
import { invalidAsinDetailSchema, type InvalidAsinDetail } from "./invalid-asin-detail.js";
import { invalidSkuDetailSchema, type InvalidSkuDetail } from "./invalid-sku-detail.js";
import { skuPrepInstructionsSchema, type SkuPrepInstructions } from "./sku-prep-instructions.js";

/** The payload of the `getPrepInstructions` response. */
export type GetPrepInstructionsPayload = {
  /** A list of prep instructions for the requested seller SKUs. */
  skuPrepInstructionsList?: SkuPrepInstructions[];
  /** A list of requested seller SKUs that could not be resolved. */
  invalidSkuList?: InvalidSkuDetail[];
  /** A list of prep instructions for the requested ASINs. */
  asinPrepInstructionsList?: AsinPrepInstructions[];
  /** A list of requested ASINs that could not be resolved. */
  invalidAsinList?: InvalidAsinDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPrepInstructionsPayloadSchema: Schema<GetPrepInstructionsPayload> =
  s.object<GetPrepInstructionsPayload>(
    {
      skuPrepInstructionsList: s.optional(s.array(s.lazy(() => skuPrepInstructionsSchema))),
      invalidSkuList: s.optional(s.array(s.lazy(() => invalidSkuDetailSchema))),
      asinPrepInstructionsList: s.optional(s.array(s.lazy(() => asinPrepInstructionsSchema))),
      invalidAsinList: s.optional(s.array(s.lazy(() => invalidAsinDetailSchema))),
    },
    { additionalProperties: s.json() },
  );
