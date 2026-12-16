import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonWeightRangeInternalSchema,
  commonWeightRangeSchema,
  type CommonWeightRange,
} from "./common-weight-range.js";

/** The requirements for a box in the packing option. */
export type CommonBoxRequirements = {
  /** The range of weights that are allowed for a package. */
  weight: CommonWeightRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonBoxRequirementsProperties: s.Shape<CommonBoxRequirements> = {
  weight: commonWeightRangeInternalSchema,
};

export const commonBoxRequirementsInternalSchema: Schema<CommonBoxRequirements> =
  s.object<CommonBoxRequirements>(commonBoxRequirementsProperties, { additionalProperties: s.json() });

export const commonBoxRequirementsSchema: Schema<CommonBoxRequirements> = s.lazySchema(() =>
  s.object<CommonBoxRequirements>(
    {
      ...commonBoxRequirementsProperties,
      weight: commonWeightRangeSchema,
    },
    { additionalProperties: s.json() },
  ),
);
