import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The `cancelSelfShipAppointment` response. */
export type CancelSelfShipAppointmentResponse = {
  /** UUID for the given operation. */
  operationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cancelSelfShipAppointmentResponseProperties: s.Shape<CancelSelfShipAppointmentResponse> = {
  operationId: s.string(),
};

export const cancelSelfShipAppointmentResponseInternalSchema: Schema<CancelSelfShipAppointmentResponse> =
  s.object<CancelSelfShipAppointmentResponse>(cancelSelfShipAppointmentResponseProperties, {
    additionalProperties: s.json(),
  });

export const cancelSelfShipAppointmentResponseSchema: Schema<CancelSelfShipAppointmentResponse> =
  s.lazySchema(() =>
    s.object<CancelSelfShipAppointmentResponse>(
      {
        ...cancelSelfShipAppointmentResponseProperties,
        operationId: s.string().check(s.minLength(36), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      },
      { additionalProperties: s.json() },
    ),
  );
