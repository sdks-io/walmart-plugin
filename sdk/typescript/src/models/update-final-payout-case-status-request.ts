import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusUpdateFinalPayoutCaseStatusRequestSchema,
  type StatusUpdateFinalPayoutCaseStatusRequest,
} from "./status-update-final-payout-case-status-request.js";

export type UpdateFinalPayoutCaseStatusRequest = {
  status: StatusUpdateFinalPayoutCaseStatusRequest;
  notes?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFinalPayoutCaseStatusRequestSchema: Schema<UpdateFinalPayoutCaseStatusRequest> =
  s.object<UpdateFinalPayoutCaseStatusRequest>(
    {
      status: statusUpdateFinalPayoutCaseStatusRequestSchema,
      notes: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
