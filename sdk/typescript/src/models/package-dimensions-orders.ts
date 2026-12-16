import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { DimensionUnit, dimensionUnitSchema } from "./dimension-unit.js";
import { WeightUnit, weightUnitSchema } from "./weight-unit.js";

/** Physical dimensions and weight of a package. */
export type PackageDimensionsOrders = {
  /** Length of the package, in the unit specified by `dimensionUnit`. */
  length?: number;
  /** Width of the package, in the unit specified by `dimensionUnit`. */
  width?: number;
  /** Height of the package, in the unit specified by `dimensionUnit`. */
  height?: number;
  /** Unit used for package length, width, and height. Default: `IN`. @default DimensionUnit.In */
  dimensionUnit?: DimensionUnit;
  /** Weight of the package, in the unit specified by `weightUnit`. */
  weight?: number;
  /** Unit used for package weight. @default WeightUnit.Lb */
  weightUnit?: WeightUnit;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const packageDimensionsOrdersProperties: s.Shape<PackageDimensionsOrders> = {
  length: s.optional(s.float64()),
  width: s.optional(s.float64()),
  height: s.optional(s.float64()),
  dimensionUnit: s.defaulted(dimensionUnitSchema, DimensionUnit.In),
  weight: s.optional(s.float64()),
  weightUnit: s.defaulted(weightUnitSchema, WeightUnit.Lb),
};

export const packageDimensionsOrdersInternalSchema: Schema<PackageDimensionsOrders> =
  s.object<PackageDimensionsOrders>(packageDimensionsOrdersProperties, { additionalProperties: s.json() });

export const packageDimensionsOrdersSchema: Schema<PackageDimensionsOrders> = s.lazySchema(() =>
  s.object<PackageDimensionsOrders>(
    {
      ...packageDimensionsOrdersProperties,
      length: s.optional(s.float64().check(s.gte(0))),
      width: s.optional(s.float64().check(s.gte(0))),
      height: s.optional(s.float64().check(s.gte(0))),
      weight: s.optional(s.float64().check(s.gte(0))),
    },
    { additionalProperties: s.json() },
  ),
);
