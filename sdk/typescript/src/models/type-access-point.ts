import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeAccessPoint = {
  Pickup: "PICKUP",
  Dropoff: "DROPOFF",
} as const;
export type TypeAccessPoint = (typeof TypeAccessPoint)[keyof typeof TypeAccessPoint] | (string & {});

export const typeAccessPointSchema: EnumSchema<TypeAccessPoint> = s.enumOf<TypeAccessPoint>(TypeAccessPoint);
