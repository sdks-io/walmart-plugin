import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commonUnitOfMeasurementSchema, type CommonUnitOfMeasurement } from "./common-unit-of-measurement.js";

/** Measurement of a package's dimensions. */
export type CommonDimensions = {
  /** The height of a package. */
  height: number;
  /** The length of a package. */
  length: number;
  /** The width of a package. */
  width: number;
  /** Unit of linear measure. */
  unitOfMeasurement: CommonUnitOfMeasurement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonDimensionsProperties: s.Shape<CommonDimensions> = {
  height: s.float64(),
  length: s.float64(),
  width: s.float64(),
  unitOfMeasurement: commonUnitOfMeasurementSchema,
};

export const commonDimensionsInternalSchema: Schema<CommonDimensions> = s.object<CommonDimensions>(
  commonDimensionsProperties,
  { additionalProperties: s.json() },
);

export const commonDimensionsSchema: Schema<CommonDimensions> = s.lazySchema(() =>
  s.object<CommonDimensions>(
    {
      ...commonDimensionsProperties,
      height: s.float64().check(s.gte(0), s.lte(100000)),
      length: s.float64().check(s.gte(0), s.lte(100000)),
      width: s.float64().check(s.gte(0), s.lte(100000)),
    },
    { additionalProperties: s.json() },
  ),
);
