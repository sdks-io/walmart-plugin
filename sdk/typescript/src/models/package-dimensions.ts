import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unitSchema, type Unit } from "./unit.js";

export type PackageDimensions = {
  length: number;
  width: number;
  height: number;
  unit: Unit;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packageDimensionsSchema: Schema<PackageDimensions> = s.object<PackageDimensions>(
  {
    length: s.float64(),
    width: s.float64(),
    height: s.float64(),
    unit: unitSchema,
  },
  { additionalProperties: s.json() },
);
