import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dayScheduleInternalSchema, dayScheduleSchema, type DaySchedule } from "./day-schedule.js";

/** Per-weekday processing schedule. */
export type OperatingHoursByDay = {
  sunday?: DaySchedule;
  monday?: DaySchedule;
  tuesday?: DaySchedule;
  wednesday?: DaySchedule;
  thursday?: DaySchedule;
  friday?: DaySchedule;
  saturday?: DaySchedule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const operatingHoursByDayProperties: s.Shape<OperatingHoursByDay> = {
  sunday: s.optional(s.lazy(() => dayScheduleInternalSchema)),
  monday: s.optional(s.lazy(() => dayScheduleInternalSchema)),
  tuesday: s.optional(s.lazy(() => dayScheduleInternalSchema)),
  wednesday: s.optional(s.lazy(() => dayScheduleInternalSchema)),
  thursday: s.optional(s.lazy(() => dayScheduleInternalSchema)),
  friday: s.optional(s.lazy(() => dayScheduleInternalSchema)),
  saturday: s.optional(s.lazy(() => dayScheduleInternalSchema)),
};

export const operatingHoursByDayInternalSchema: Schema<OperatingHoursByDay> = s.object<OperatingHoursByDay>(
  operatingHoursByDayProperties,
  { additionalProperties: s.json() },
);

export const operatingHoursByDaySchema: Schema<OperatingHoursByDay> = s.lazySchema(() =>
  s.object<OperatingHoursByDay>(
    {
      ...operatingHoursByDayProperties,
      sunday: s.optional(s.lazy(() => dayScheduleSchema)),
      monday: s.optional(s.lazy(() => dayScheduleSchema)),
      tuesday: s.optional(s.lazy(() => dayScheduleSchema)),
      wednesday: s.optional(s.lazy(() => dayScheduleSchema)),
      thursday: s.optional(s.lazy(() => dayScheduleSchema)),
      friday: s.optional(s.lazy(() => dayScheduleSchema)),
      saturday: s.optional(s.lazy(() => dayScheduleSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
