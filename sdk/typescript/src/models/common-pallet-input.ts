import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonDimensionsInternalSchema,
  commonDimensionsSchema,
  type CommonDimensions,
} from "./common-dimensions.js";
import { commonStackabilitySchema, type CommonStackability } from "./common-stackability.js";
import { commonWeightInternalSchema, commonWeightSchema, type CommonWeight } from "./common-weight.js";

/** Contains input information about a pallet to be used in the inbound plan. */
export type CommonPalletInput = {
  /** Measurement of a package's dimensions. */
  dimensions?: CommonDimensions;
  /**
   * The number of containers where all other properties like weight or dimensions are identical.
   */
  quantity: number;
  /** Indicates whether pallets will be stacked when carrier arrives for pick-up. */
  stackability?: CommonStackability;
  /** The weight of a package. */
  weight?: CommonWeight;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonPalletInputProperties: s.Shape<CommonPalletInput> = {
  dimensions: s.optional(s.lazy(() => commonDimensionsInternalSchema)),
  quantity: s.int(),
  stackability: s.optional(s.lazy(() => commonStackabilitySchema)),
  weight: s.optional(s.lazy(() => commonWeightInternalSchema)),
};

export const commonPalletInputInternalSchema: Schema<CommonPalletInput> = s.object<CommonPalletInput>(
  commonPalletInputProperties,
  { additionalProperties: s.json() },
);

export const commonPalletInputSchema: Schema<CommonPalletInput> = s.lazySchema(() =>
  s.object<CommonPalletInput>(
    {
      ...commonPalletInputProperties,
      dimensions: s.optional(s.lazy(() => commonDimensionsSchema)),
      quantity: s.int().check(s.gte(1), s.lte(10000)),
      weight: s.optional(s.lazy(() => commonWeightSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
