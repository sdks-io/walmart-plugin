import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonPaginationInternalSchema,
  commonPaginationSchema,
  type CommonPagination,
} from "./common-pagination.js";
import { commonPalletInternalSchema, commonPalletSchema, type CommonPallet } from "./common-pallet.js";

/** Paginated response containing pallets in an inbound plan. */
export type ListInboundPlanPalletsResponse = {
  /** Pallets included in the inbound plan. */
  pallets: CommonPallet[];
  /** Contains tokens to fetch from a certain page. */
  pagination?: CommonPagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listInboundPlanPalletsResponseProperties: s.Shape<ListInboundPlanPalletsResponse> = {
  pallets: s.array(s.lazy(() => commonPalletInternalSchema)),
  pagination: s.optional(s.lazy(() => commonPaginationInternalSchema)),
};

export const listInboundPlanPalletsResponseInternalSchema: Schema<ListInboundPlanPalletsResponse> =
  s.object<ListInboundPlanPalletsResponse>(listInboundPlanPalletsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listInboundPlanPalletsResponseSchema: Schema<ListInboundPlanPalletsResponse> = s.lazySchema(() =>
  s.object<ListInboundPlanPalletsResponse>(
    {
      ...listInboundPlanPalletsResponseProperties,
      pallets: s.array(s.lazy(() => commonPalletSchema)),
      pagination: s.optional(s.lazy(() => commonPaginationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
