import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonAppointmentSlotTimeSchema,
  type CommonAppointmentSlotTime,
} from "./common-appointment-slot-time.js";

/** The Ship Node appointment slot for the transportation option. */
export type CommonAppointmentSlot = {
  /** An identifier to a self-ship appointment slot. */
  slotId: string;
  /** An appointment slot time with start and end. */
  slotTime: CommonAppointmentSlotTime;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonAppointmentSlotProperties: s.Shape<CommonAppointmentSlot> = {
  slotId: s.string(),
  slotTime: commonAppointmentSlotTimeSchema,
};

export const commonAppointmentSlotInternalSchema: Schema<CommonAppointmentSlot> =
  s.object<CommonAppointmentSlot>(commonAppointmentSlotProperties, { additionalProperties: s.json() });

export const commonAppointmentSlotSchema: Schema<CommonAppointmentSlot> = s.lazySchema(() =>
  s.object<CommonAppointmentSlot>(
    {
      ...commonAppointmentSlotProperties,
      slotId: s.string().check(s.minLength(38), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
    },
    { additionalProperties: s.json() },
  ),
);
