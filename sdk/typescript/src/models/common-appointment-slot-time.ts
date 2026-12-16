import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** An appointment slot time with start and end. */
export type CommonAppointmentSlotTime = {
  /** The end timestamp of the appointment in UTC. */
  endTime: Date;
  /** The start timestamp of the appointment in UTC. */
  startTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commonAppointmentSlotTimeSchema: Schema<CommonAppointmentSlotTime> =
  s.object<CommonAppointmentSlotTime>(
    {
      endTime: s.dateTime(),
      startTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
