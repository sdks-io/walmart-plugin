import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonSelfShipAppointmentDetailsInternalSchema,
  commonSelfShipAppointmentDetailsSchema,
  type CommonSelfShipAppointmentDetails,
} from "./common-self-ship-appointment-details.js";

/** The `scheduleSelfShipAppointment` response. */
export type ScheduleSelfShipAppointmentResponse = {
  /** Appointment details for carrier pickup or Ship Node appointments. */
  selfShipAppointmentDetails: CommonSelfShipAppointmentDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const scheduleSelfShipAppointmentResponseProperties: s.Shape<ScheduleSelfShipAppointmentResponse> = {
  selfShipAppointmentDetails: commonSelfShipAppointmentDetailsInternalSchema,
};

export const scheduleSelfShipAppointmentResponseInternalSchema: Schema<ScheduleSelfShipAppointmentResponse> =
  s.object<ScheduleSelfShipAppointmentResponse>(scheduleSelfShipAppointmentResponseProperties, {
    additionalProperties: s.json(),
  });

export const scheduleSelfShipAppointmentResponseSchema: Schema<ScheduleSelfShipAppointmentResponse> =
  s.lazySchema(() =>
    s.object<ScheduleSelfShipAppointmentResponse>(
      {
        ...scheduleSelfShipAppointmentResponseProperties,
        selfShipAppointmentDetails: commonSelfShipAppointmentDetailsSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
