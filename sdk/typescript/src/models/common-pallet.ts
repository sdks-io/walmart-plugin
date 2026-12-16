import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonDimensionsInternalSchema,
  commonDimensionsSchema,
  type CommonDimensions,
} from "./common-dimensions.js";
import { commonStackabilitySchema, type CommonStackability } from "./common-stackability.js";
import { commonWeightInternalSchema, commonWeightSchema, type CommonWeight } from "./common-weight.js";

/** Contains information about a pallet used in the inbound plan. */
export type CommonPallet = {
  /** Measurement of a package's dimensions. */
  dimensions?: CommonDimensions;
  /** Primary key to uniquely identify a Package (Box or Pallet). */
  packageId: string;
  /**
   * The number of containers where all other properties like weight or dimensions are identical.
   */
  quantity?: number;
  /** Indicates whether pallets will be stacked when carrier arrives for pick-up. */
  stackability?: CommonStackability;
  /** The weight of a package. */
  weight?: CommonWeight;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonPalletProperties: s.Shape<CommonPallet> = {
  dimensions: s.optional(s.lazy(() => commonDimensionsInternalSchema)),
  packageId: s.string(),
  quantity: s.optional(s.int()),
  stackability: s.optional(s.lazy(() => commonStackabilitySchema)),
  weight: s.optional(s.lazy(() => commonWeightInternalSchema)),
};

export const commonPalletInternalSchema: Schema<CommonPallet> = s.object<CommonPallet>(
  commonPalletProperties,
  { additionalProperties: s.json() },
);

export const commonPalletSchema: Schema<CommonPallet> = s.lazySchema(() =>
  s.object<CommonPallet>(
    {
      ...commonPalletProperties,
      dimensions: s.optional(s.lazy(() => commonDimensionsSchema)),
      packageId: s.string().check(s.minLength(38), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      quantity: s.optional(s.int().check(s.gte(1), s.lte(10000))),
      weight: s.optional(s.lazy(() => commonWeightSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
