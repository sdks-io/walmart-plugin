import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonAppointmentSlotTimeSchema,
  type CommonAppointmentSlotTime,
} from "./common-appointment-slot-time.js";

/** Appointment details for carrier pickup or Ship Node appointments. */
export type CommonSelfShipAppointmentDetails = {
  /** Identifier for appointment. */
  appointmentId?: number;
  /** An appointment slot time with start and end. */
  appointmentSlotTime?: CommonAppointmentSlotTime;
  /** Status of the appointment. */
  appointmentStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonSelfShipAppointmentDetailsProperties: s.Shape<CommonSelfShipAppointmentDetails> = {
  appointmentId: s.optional(s.float64()),
  appointmentSlotTime: s.optional(s.lazy(() => commonAppointmentSlotTimeSchema)),
  appointmentStatus: s.optional(s.string()),
};

export const commonSelfShipAppointmentDetailsInternalSchema: Schema<CommonSelfShipAppointmentDetails> =
  s.object<CommonSelfShipAppointmentDetails>(commonSelfShipAppointmentDetailsProperties, {
    additionalProperties: s.json(),
  });

export const commonSelfShipAppointmentDetailsSchema: Schema<CommonSelfShipAppointmentDetails> = s.lazySchema(
  () =>
    s.object<CommonSelfShipAppointmentDetails>(
      {
        ...commonSelfShipAppointmentDetailsProperties,
        appointmentStatus: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
      },
      { additionalProperties: s.json() },
    ),
);
