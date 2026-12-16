import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusShipping = {
  PreTransit: "PRE_TRANSIT",
  InTransit: "IN_TRANSIT",
  OutForDelivery: "OUT_FOR_DELIVERY",
  Delivered: "DELIVERED",
  Exception: "EXCEPTION",
  Returned: "RETURNED",
  Unknown: "UNKNOWN",
} as const;
export type StatusShipping = (typeof StatusShipping)[keyof typeof StatusShipping] | (string & {});

export const statusShippingSchema: EnumSchema<StatusShipping> = s.enumOf<StatusShipping>(StatusShipping);
