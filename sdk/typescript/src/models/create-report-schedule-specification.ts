import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  periodCreateReportScheduleSpecificationSchema,
  type PeriodCreateReportScheduleSpecification,
} from "./period-create-report-schedule-specification.js";

export type CreateReportScheduleSpecification = {
  reportType: string;
  period: PeriodCreateReportScheduleSpecification;
  marketplaceIds?: string[];
  reportOptions?: Record<string, string>;
  /** When to first run the schedule (default now) */
  nextReportCreationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createReportScheduleSpecificationSchema: Schema<CreateReportScheduleSpecification> =
  s.object<CreateReportScheduleSpecification>(
    {
      reportType: s.string(),
      period: periodCreateReportScheduleSpecificationSchema,
      marketplaceIds: s.optional(s.array(s.string())),
      reportOptions: s.optional(s.record(s.string(), s.string())),
      nextReportCreationTime: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
