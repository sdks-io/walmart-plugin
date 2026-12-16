import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commonUnitOfWeightSchema, type CommonUnitOfWeight } from "./common-unit-of-weight.js";

/** The range of weights that are allowed for a package. */
export type CommonWeightRange = {
  /** Maximum allowed weight. */
  maximum: number;
  /** Minimum allowed weight. */
  minimum: number;
  /** Unit of the weight being measured. */
  unit: CommonUnitOfWeight;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonWeightRangeProperties: s.Shape<CommonWeightRange> = {
  maximum: s.float64(),
  minimum: s.float64(),
  unit: commonUnitOfWeightSchema,
};

export const commonWeightRangeInternalSchema: Schema<CommonWeightRange> = s.object<CommonWeightRange>(
  commonWeightRangeProperties,
  { additionalProperties: s.json() },
);

export const commonWeightRangeSchema: Schema<CommonWeightRange> = s.lazySchema(() =>
  s.object<CommonWeightRange>(
    {
      ...commonWeightRangeProperties,
      maximum: s.float64().check(s.gte(0), s.lte(100000)),
      minimum: s.float64().check(s.gte(0), s.lte(100000)),
    },
    { additionalProperties: s.json() },
  ),
);
