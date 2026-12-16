import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  verificationStatusUpdateVerificationStatusResponseSchema,
  type VerificationStatusUpdateVerificationStatusResponse,
} from "./verification-status-update-verification-status-response.js";

/** Recorded verification outcome for the order. */
export type UpdateVerificationStatusResponse = {
  /** Purchase order identifier assigned by Walmart. */
  purchaseOrderId?: string;
  /** Result of the buyer identity or age verification. */
  verificationStatus?: VerificationStatusUpdateVerificationStatusResponse;
  /** Date and time when the status was updated, in ISO 8601 format. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateVerificationStatusResponseSchema: Schema<UpdateVerificationStatusResponse> =
  s.object<UpdateVerificationStatusResponse>(
    {
      purchaseOrderId: s.optional(s.string()),
      verificationStatus: s.optional(s.lazy(() => verificationStatusUpdateVerificationStatusResponseSchema)),
      updatedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
