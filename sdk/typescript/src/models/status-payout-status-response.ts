import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusPayoutStatusResponse = {
  Pending: "Pending",
  Processing: "Processing",
  Completed: "Completed",
  Failed: "Failed",
  OnHold: "OnHold",
} as const;
export type StatusPayoutStatusResponse =
  | (typeof StatusPayoutStatusResponse)[keyof typeof StatusPayoutStatusResponse]
  | (string & {});

export const statusPayoutStatusResponseSchema: EnumSchema<StatusPayoutStatusResponse> =
  s.enumOf<StatusPayoutStatusResponse>(StatusPayoutStatusResponse);
