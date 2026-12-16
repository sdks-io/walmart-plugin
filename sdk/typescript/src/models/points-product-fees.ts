import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Walmart Rewards points information used in the fee estimate. */
export type PointsProductFees = {
  /** Number of Walmart Rewards points. */
  pointsNumber?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pointsProductFeesSchema: Schema<PointsProductFees> = s.object<PointsProductFees>(
  {
    pointsNumber: s.optional(s.int()),
    _keysMap: {
      pointsNumber: "PointsNumber",
    },
  },
  { additionalProperties: s.json() },
);
