import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonPackingOptionInternalSchema,
  commonPackingOptionSchema,
  type CommonPackingOption,
} from "./common-packing-option.js";
import {
  commonPaginationInternalSchema,
  commonPaginationSchema,
  type CommonPagination,
} from "./common-pagination.js";

/** The `listPackingOptions` response. */
export type ListPackingOptionsResponse = {
  /** List of packing options. */
  packingOptions: CommonPackingOption[];
  /** Contains tokens to fetch from a certain page. */
  pagination?: CommonPagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listPackingOptionsResponseProperties: s.Shape<ListPackingOptionsResponse> = {
  packingOptions: s.array(s.lazy(() => commonPackingOptionInternalSchema)),
  pagination: s.optional(s.lazy(() => commonPaginationInternalSchema)),
};

export const listPackingOptionsResponseInternalSchema: Schema<ListPackingOptionsResponse> =
  s.object<ListPackingOptionsResponse>(listPackingOptionsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listPackingOptionsResponseSchema: Schema<ListPackingOptionsResponse> = s.lazySchema(() =>
  s.object<ListPackingOptionsResponse>(
    {
      ...listPackingOptionsResponseProperties,
      packingOptions: s.array(s.lazy(() => commonPackingOptionSchema)),
      pagination: s.optional(s.lazy(() => commonPaginationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
