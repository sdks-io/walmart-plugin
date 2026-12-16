import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelReportResponse = {
  reportId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelReportResponseSchema: Schema<CancelReportResponse> = s.object<CancelReportResponse>(
  {
    reportId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
