import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Contains details for a transportation carrier appointment. */
export type CommonCarrierAppointment = {
  /** The end timestamp of the appointment in UTC. */
  endTime: Date;
  /** The start timestamp of the appointment in UTC. */
  startTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commonCarrierAppointmentSchema: Schema<CommonCarrierAppointment> =
  s.object<CommonCarrierAppointment>(
    {
      endTime: s.dateTime(),
      startTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
