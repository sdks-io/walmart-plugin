import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DaySchedule = {
  /** Whether the supply source processes orders on this day. */
  isWorkingDay?: boolean;
  /** Local order cut-off time, 24-hour HH:mm. Omitted on non-working days. */
  cutOffTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dayScheduleProperties: s.Shape<DaySchedule> = {
  isWorkingDay: s.optional(s.boolean()),
  cutOffTime: s.optional(s.string()),
};

export const dayScheduleInternalSchema: Schema<DaySchedule> = s.object<DaySchedule>(dayScheduleProperties, {
  additionalProperties: s.json(),
});

export const dayScheduleSchema: Schema<DaySchedule> = s.lazySchema(() =>
  s.object<DaySchedule>(
    {
      ...dayScheduleProperties,
      cutOffTime: s.optional(s.string().check(s.pattern("^([01][0-9]|2[0-3]):[0-5][0-9]$"))),
    },
    { additionalProperties: s.json() },
  ),
);
