import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unitSchema, type Unit } from "./unit.js";

export type Size = {
  width?: number;
  length?: number;
  unit?: Unit;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sizeSchema: Schema<Size> = s.object<Size>(
  {
    width: s.optional(s.float64()),
    length: s.optional(s.float64()),
    unit: s.optional(s.lazy(() => unitSchema)),
  },
  { additionalProperties: s.json() },
);
