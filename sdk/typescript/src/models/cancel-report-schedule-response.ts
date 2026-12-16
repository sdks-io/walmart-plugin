import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelReportScheduleResponse = {
  reportScheduleId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelReportScheduleResponseSchema: Schema<CancelReportScheduleResponse> =
  s.object<CancelReportScheduleResponse>(
    {
      reportScheduleId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
