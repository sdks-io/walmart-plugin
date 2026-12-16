import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusUpdateFinalPayoutCaseStatusRequest = {
  Resolved: "Resolved",
  Closed: "Closed",
} as const;
export type StatusUpdateFinalPayoutCaseStatusRequest =
  | (typeof StatusUpdateFinalPayoutCaseStatusRequest)[keyof typeof StatusUpdateFinalPayoutCaseStatusRequest]
  | (string & {});

export const statusUpdateFinalPayoutCaseStatusRequestSchema: EnumSchema<StatusUpdateFinalPayoutCaseStatusRequest> =
  s.enumOf<StatusUpdateFinalPayoutCaseStatusRequest>(StatusUpdateFinalPayoutCaseStatusRequest);
