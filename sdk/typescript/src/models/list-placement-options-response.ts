import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonPaginationInternalSchema,
  commonPaginationSchema,
  type CommonPagination,
} from "./common-pagination.js";
import {
  commonPlacementOptionInternalSchema,
  commonPlacementOptionSchema,
  type CommonPlacementOption,
} from "./common-placement-option.js";

/** The `listPlacementOptions` response. */
export type ListPlacementOptionsResponse = {
  /** Placement options generated for the inbound plan. */
  placementOptions: CommonPlacementOption[];
  /** Contains tokens to fetch from a certain page. */
  pagination?: CommonPagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listPlacementOptionsResponseProperties: s.Shape<ListPlacementOptionsResponse> = {
  placementOptions: s.array(s.lazy(() => commonPlacementOptionInternalSchema)),
  pagination: s.optional(s.lazy(() => commonPaginationInternalSchema)),
};

export const listPlacementOptionsResponseInternalSchema: Schema<ListPlacementOptionsResponse> =
  s.object<ListPlacementOptionsResponse>(listPlacementOptionsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listPlacementOptionsResponseSchema: Schema<ListPlacementOptionsResponse> = s.lazySchema(() =>
  s.object<ListPlacementOptionsResponse>(
    {
      ...listPlacementOptionsResponseProperties,
      placementOptions: s.array(s.lazy(() => commonPlacementOptionSchema)),
      pagination: s.optional(s.lazy(() => commonPaginationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
