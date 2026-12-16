import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonInboundPlanSummaryInternalSchema,
  commonInboundPlanSummarySchema,
  type CommonInboundPlanSummary,
} from "./common-inbound-plan-summary.js";
import {
  commonPaginationInternalSchema,
  commonPaginationSchema,
  type CommonPagination,
} from "./common-pagination.js";

/** Paginated response containing inbound plan summaries. */
export type ListInboundPlansResponse = {
  /** Inbound plans that match the request criteria, including summary information for each plan. */
  inboundPlans?: CommonInboundPlanSummary[];
  /** Contains tokens to fetch from a certain page. */
  pagination?: CommonPagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listInboundPlansResponseProperties: s.Shape<ListInboundPlansResponse> = {
  inboundPlans: s.optional(s.array(s.lazy(() => commonInboundPlanSummaryInternalSchema))),
  pagination: s.optional(s.lazy(() => commonPaginationInternalSchema)),
};

export const listInboundPlansResponseInternalSchema: Schema<ListInboundPlansResponse> =
  s.object<ListInboundPlansResponse>(listInboundPlansResponseProperties, { additionalProperties: s.json() });

export const listInboundPlansResponseSchema: Schema<ListInboundPlansResponse> = s.lazySchema(() =>
  s.object<ListInboundPlansResponse>(
    {
      ...listInboundPlansResponseProperties,
      inboundPlans: s.optional(s.array(s.lazy(() => commonInboundPlanSummarySchema))),
      pagination: s.optional(s.lazy(() => commonPaginationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
