import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonAppointmentSlotInternalSchema,
  commonAppointmentSlotSchema,
  type CommonAppointmentSlot,
} from "./common-appointment-slot.js";

/**
 * The self ship appointment time slots availability and an expiration date for which the slots can
 * be scheduled.
 */
export type CommonSelfShipAppointmentSlotsAvailability = {
  /** The time at which the self ship appointment slot expires. In ISO 8601 datetime format. */
  expiresAt?: Date;
  /** A list of appointment slots. */
  slots?: CommonAppointmentSlot[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonSelfShipAppointmentSlotsAvailabilityProperties: s.Shape<CommonSelfShipAppointmentSlotsAvailability> =
  {
    expiresAt: s.optional(s.dateTime()),
    slots: s.optional(s.array(s.lazy(() => commonAppointmentSlotInternalSchema))),
  };

export const commonSelfShipAppointmentSlotsAvailabilityInternalSchema: Schema<CommonSelfShipAppointmentSlotsAvailability> =
  s.object<CommonSelfShipAppointmentSlotsAvailability>(commonSelfShipAppointmentSlotsAvailabilityProperties, {
    additionalProperties: s.json(),
  });

export const commonSelfShipAppointmentSlotsAvailabilitySchema: Schema<CommonSelfShipAppointmentSlotsAvailability> =
  s.lazySchema(() =>
    s.object<CommonSelfShipAppointmentSlotsAvailability>(
      {
        ...commonSelfShipAppointmentSlotsAvailabilityProperties,
        slots: s.optional(s.array(s.lazy(() => commonAppointmentSlotSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
