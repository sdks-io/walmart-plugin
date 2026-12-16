import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateReportResponse = {
  reportId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createReportResponseSchema: Schema<CreateReportResponse> = s.object<CreateReportResponse>(
  {
    reportId: s.string(),
  },
  { additionalProperties: s.json() },
);
