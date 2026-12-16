import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Outcome of the fee estimate. */
export const StatusProductFees = {
  Success: "Success",
  ClientError: "ClientError",
  ServiceError: "ServiceError",
} as const;
export type StatusProductFees = (typeof StatusProductFees)[keyof typeof StatusProductFees] | (string & {});

export const statusProductFeesSchema: EnumSchema<StatusProductFees> =
  s.enumOf<StatusProductFees>(StatusProductFees);
