import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Result of the buyer identity or age verification. */
export const VerificationStatusUpdateVerificationStatusResponse = {
  Approved: "APPROVED",
  Rejected: "REJECTED",
} as const;
export type VerificationStatusUpdateVerificationStatusResponse =
  | (typeof VerificationStatusUpdateVerificationStatusResponse)[keyof typeof VerificationStatusUpdateVerificationStatusResponse]
  | (string & {});

export const verificationStatusUpdateVerificationStatusResponseSchema: EnumSchema<VerificationStatusUpdateVerificationStatusResponse> =
  s.enumOf<VerificationStatusUpdateVerificationStatusResponse>(
    VerificationStatusUpdateVerificationStatusResponse,
  );
