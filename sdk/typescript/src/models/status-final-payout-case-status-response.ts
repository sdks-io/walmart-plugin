import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusFinalPayoutCaseStatusResponse = {
  Open: "Open",
  UnderReview: "UnderReview",
  Resolved: "Resolved",
  Closed: "Closed",
} as const;
export type StatusFinalPayoutCaseStatusResponse =
  | (typeof StatusFinalPayoutCaseStatusResponse)[keyof typeof StatusFinalPayoutCaseStatusResponse]
  | (string & {});

export const statusFinalPayoutCaseStatusResponseSchema: EnumSchema<StatusFinalPayoutCaseStatusResponse> =
  s.enumOf<StatusFinalPayoutCaseStatusResponse>(StatusFinalPayoutCaseStatusResponse);
