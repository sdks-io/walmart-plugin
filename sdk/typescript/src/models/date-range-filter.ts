import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DateRangeFilter = {
  LastUpdatedAfter: "LastUpdatedAfter",
  LastUpdatedBefore: "LastUpdatedBefore",
} as const;
export type DateRangeFilter = (typeof DateRangeFilter)[keyof typeof DateRangeFilter] | (string & {});

export const dateRangeFilterSchema: EnumSchema<DateRangeFilter> = s.enumOf<DateRangeFilter>(DateRangeFilter);
