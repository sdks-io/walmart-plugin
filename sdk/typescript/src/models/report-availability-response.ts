import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReportAvailabilityResponse = {
  availableDates?: string[];
  isWfsReportPresent?: boolean;
  isLegacyReportPresent?: boolean;
  isMtReportPresent?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportAvailabilityResponseSchema: Schema<ReportAvailabilityResponse> =
  s.object<ReportAvailabilityResponse>(
    {
      availableDates: s.optional(s.array(s.string())),
      isWfsReportPresent: s.optional(s.boolean()),
      isLegacyReportPresent: s.optional(s.boolean()),
      isMtReportPresent: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
