import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusPayments = {
  Open: "Open",
  Closed: "Closed",
  Transferred: "Transferred",
} as const;
export type StatusPayments = (typeof StatusPayments)[keyof typeof StatusPayments] | (string & {});

export const statusPaymentsSchema: EnumSchema<StatusPayments> = s.enumOf<StatusPayments>(StatusPayments);
