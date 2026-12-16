import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportSchema, type Report } from "./report.js";

export type GetReportsResponse = {
  nextToken?: string;
  reports?: Report[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getReportsResponseSchema: Schema<GetReportsResponse> = s.object<GetReportsResponse>(
  {
    nextToken: s.optional(s.string()),
    reports: s.optional(s.array(s.lazy(() => reportSchema))),
  },
  { additionalProperties: s.json() },
);
