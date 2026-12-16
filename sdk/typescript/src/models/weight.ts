import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unitWeightSchema, type UnitWeight } from "./unit-weight.js";

export type Weight = {
  value: number;
  unit: UnitWeight;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const weightSchema: Schema<Weight> = s.object<Weight>(
  {
    value: s.float64(),
    unit: unitWeightSchema,
  },
  { additionalProperties: s.json() },
);
