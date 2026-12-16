import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportScheduleSchema, type ReportSchedule } from "./report-schedule.js";

export type GetReportSchedulesResponse = {
  reportSchedules?: ReportSchedule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getReportSchedulesResponseSchema: Schema<GetReportSchedulesResponse> =
  s.object<GetReportSchedulesResponse>(
    {
      reportSchedules: s.optional(s.array(s.lazy(() => reportScheduleSchema))),
    },
    { additionalProperties: s.json() },
  );
