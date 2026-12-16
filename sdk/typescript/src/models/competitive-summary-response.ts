import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  competitiveSummaryResponseBodySchema,
  type CompetitiveSummaryResponseBody,
} from "./competitive-summary-response-body.js";
import {
  getOffersHttpStatusLineInternalSchema,
  getOffersHttpStatusLineSchema,
  type GetOffersHttpStatusLine,
} from "./get-offers-http-status-line.js";

/** Competitive summary response for one item in the batch. */
export type CompetitiveSummaryResponse = {
  /** HTTP status information associated with the response. */
  status?: GetOffersHttpStatusLine;
  /** Competitive summary information returned for a Walmart item. */
  body?: CompetitiveSummaryResponseBody;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const competitiveSummaryResponseProperties: s.Shape<CompetitiveSummaryResponse> = {
  status: s.optional(s.lazy(() => getOffersHttpStatusLineInternalSchema)),
  body: s.optional(s.lazy(() => competitiveSummaryResponseBodySchema)),
};

export const competitiveSummaryResponseInternalSchema: Schema<CompetitiveSummaryResponse> =
  s.object<CompetitiveSummaryResponse>(competitiveSummaryResponseProperties, {
    additionalProperties: s.json(),
  });

export const competitiveSummaryResponseSchema: Schema<CompetitiveSummaryResponse> = s.lazySchema(() =>
  s.object<CompetitiveSummaryResponse>(
    {
      ...competitiveSummaryResponseProperties,
      status: s.optional(s.lazy(() => getOffersHttpStatusLineSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
