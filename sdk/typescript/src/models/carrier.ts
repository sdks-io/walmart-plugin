import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Carrier responsible for the shipment. */
export const Carrier = {
  Ups: "UPS",
  Usps: "USPS",
  FedEx: "FedEx",
  OnTrac: "OnTrac",
  LaserShip: "LaserShip",
  WalmartGround: "WALMART_GROUND",
  Other: "OTHER",
} as const;
export type Carrier = (typeof Carrier)[keyof typeof Carrier] | (string & {});

export const carrierSchema: EnumSchema<Carrier> = s.enumOf<Carrier>(Carrier);
