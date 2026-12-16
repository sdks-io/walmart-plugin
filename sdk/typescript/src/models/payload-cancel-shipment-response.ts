import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cancellationStatusSchema, type CancellationStatus } from "./cancellation-status.js";

export type PayloadCancelShipmentResponse = {
  /** Whether the cancellation was accepted by the carrier. */
  cancelled?: boolean;
  cancellationStatus?: CancellationStatus;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const payloadCancelShipmentResponseSchema: Schema<PayloadCancelShipmentResponse> =
  s.object<PayloadCancelShipmentResponse>(
    {
      cancelled: s.optional(s.boolean()),
      cancellationStatus: s.optional(s.lazy(() => cancellationStatusSchema)),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
