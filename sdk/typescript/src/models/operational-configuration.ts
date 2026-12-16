import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  operatingHoursByDayInternalSchema,
  operatingHoursByDaySchema,
  type OperatingHoursByDay,
} from "./operating-hours-by-day.js";

/**
 * Operating calendar for the supply source — which weekdays it processes orders, the daily order
 * cut-off, and one-off non-working dates.
 */
export type OperationalConfiguration = {
  /** Per-weekday processing schedule. */
  operatingHoursByDay: OperatingHoursByDay;
  /** One-off non-working dates, outside the weekly schedule. */
  additionalDaysOff: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const operationalConfigurationProperties: s.Shape<OperationalConfiguration> = {
  operatingHoursByDay: operatingHoursByDayInternalSchema,
  additionalDaysOff: s.array(s.dateOnly()),
};

export const operationalConfigurationInternalSchema: Schema<OperationalConfiguration> =
  s.object<OperationalConfiguration>(operationalConfigurationProperties, { additionalProperties: s.json() });

export const operationalConfigurationSchema: Schema<OperationalConfiguration> = s.lazySchema(() =>
  s.object<OperationalConfiguration>(
    {
      ...operationalConfigurationProperties,
      operatingHoursByDay: operatingHoursByDaySchema,
    },
    { additionalProperties: s.json() },
  ),
);
