import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { patchOperationSchema, type PatchOperation } from "./patch-operation.js";

/** The product type and patch operations to use when partially updating a listings item. */
export type ListingsItemPatchRequest = {
  /** Walmart product type for the listing. */
  productType: string;
  /** Patch operations to apply to the listing. */
  patches: PatchOperation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listingsItemPatchRequestSchema: Schema<ListingsItemPatchRequest> =
  s.object<ListingsItemPatchRequest>(
    {
      productType: s.string(),
      patches: s.array(s.lazy(() => patchOperationSchema)),
    },
    { additionalProperties: s.json() },
  );
