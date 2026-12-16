import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The `generateSelfShipAppointmentSlots` response. */
export type GenerateSelfShipAppointmentSlotsResponse = {
  /** UUID for the given operation. */
  operationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const generateSelfShipAppointmentSlotsResponseProperties: s.Shape<GenerateSelfShipAppointmentSlotsResponse> =
  {
    operationId: s.string(),
  };

export const generateSelfShipAppointmentSlotsResponseInternalSchema: Schema<GenerateSelfShipAppointmentSlotsResponse> =
  s.object<GenerateSelfShipAppointmentSlotsResponse>(generateSelfShipAppointmentSlotsResponseProperties, {
    additionalProperties: s.json(),
  });

export const generateSelfShipAppointmentSlotsResponseSchema: Schema<GenerateSelfShipAppointmentSlotsResponse> =
  s.lazySchema(() =>
    s.object<GenerateSelfShipAppointmentSlotsResponse>(
      {
        ...generateSelfShipAppointmentSlotsResponseProperties,
        operationId: s.string().check(s.minLength(36), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      },
      { additionalProperties: s.json() },
    ),
  );
