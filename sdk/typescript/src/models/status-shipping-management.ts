import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** ACTIVE enables the supply source; INACTIVE disables it. */
export const StatusShippingManagement = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusShippingManagement =
  | (typeof StatusShippingManagement)[keyof typeof StatusShippingManagement]
  | (string & {});

export const statusShippingManagementSchema: EnumSchema<StatusShippingManagement> =
  s.enumOf<StatusShippingManagement>(StatusShippingManagement);
