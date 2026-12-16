import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { opSchema, type Op } from "./op.js";

/**
 * A change to apply to a listing attribute. Each operation specifies the attribute to change and
 * the new value.
 */
export type PatchOperation = {
  /** Type of operation to perform on the attribute. */
  op: Op;
  /**
   * JSON Pointer path to the attribute to change. For example, `/attributes/brand` refers to the
   * `brand` attribute in the listing's attributes object.
   */
  path: string;
  /** Value to set for the attribute. This field is absent for `delete` operations. */
  value?: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const patchOperationSchema: Schema<PatchOperation> = s.object<PatchOperation>(
  {
    op: opSchema,
    path: s.string(),
    value: s.optional(s.array(s.record(s.string(), s.unknown()))),
  },
  { additionalProperties: s.json() },
);
