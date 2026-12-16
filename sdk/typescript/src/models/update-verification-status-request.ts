import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rejectionReasonSchema, type RejectionReason } from "./rejection-reason.js";
import { verificationStatusSchema, type VerificationStatus } from "./verification-status.js";

/**
 * Records the verification outcome for a regulated order. If `verificationStatus` is `REJECTED`,
 * you must provide the `rejectionReason`.
 */
export type UpdateVerificationStatusRequest = {
  /** Outcome of buyer identity or age verification at pickup. */
  verificationStatus: VerificationStatus;
  /**
   * Reason verification was rejected. Required when `verificationStatus` is `REJECTED`. Ignored for
   * `APPROVED`.
   */
  rejectionReason?: RejectionReason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateVerificationStatusRequestSchema: Schema<UpdateVerificationStatusRequest> =
  s.object<UpdateVerificationStatusRequest>(
    {
      verificationStatus: verificationStatusSchema,
      rejectionReason: s.optional(s.lazy(() => rejectionReasonSchema)),
    },
    { additionalProperties: s.json() },
  );
