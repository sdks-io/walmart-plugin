import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateReportScheduleResponse = {
  reportScheduleId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createReportScheduleResponseSchema: Schema<CreateReportScheduleResponse> =
  s.object<CreateReportScheduleResponse>(
    {
      reportScheduleId: s.string(),
    },
    { additionalProperties: s.json() },
  );
