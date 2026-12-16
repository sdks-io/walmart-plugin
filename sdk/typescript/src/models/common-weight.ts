import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commonUnitOfWeightSchema, type CommonUnitOfWeight } from "./common-unit-of-weight.js";

/** The weight of a package. */
export type CommonWeight = {
  /** Unit of the weight being measured. */
  unit: CommonUnitOfWeight;
  /** Value of a weight. */
  value: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonWeightProperties: s.Shape<CommonWeight> = {
  unit: commonUnitOfWeightSchema,
  value: s.float64(),
};

export const commonWeightInternalSchema: Schema<CommonWeight> = s.object<CommonWeight>(
  commonWeightProperties,
  { additionalProperties: s.json() },
);

export const commonWeightSchema: Schema<CommonWeight> = s.lazySchema(() =>
  s.object<CommonWeight>(
    {
      ...commonWeightProperties,
      value: s.float64().check(s.gte(0), s.lte(100000)),
    },
    { additionalProperties: s.json() },
  ),
);
