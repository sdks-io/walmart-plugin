import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonPaginationInternalSchema,
  commonPaginationSchema,
  type CommonPagination,
} from "./common-pagination.js";
import {
  commonTransportationOptionInternalSchema,
  commonTransportationOptionSchema,
  type CommonTransportationOption,
} from "./common-transportation-option.js";

/** The `listTransportationOptions` response. */
export type ListTransportationOptionsResponse = {
  /** Transportation options generated for the placement option. */
  transportationOptions: CommonTransportationOption[];
  /** Contains tokens to fetch from a certain page. */
  pagination?: CommonPagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listTransportationOptionsResponseProperties: s.Shape<ListTransportationOptionsResponse> = {
  transportationOptions: s.array(s.lazy(() => commonTransportationOptionInternalSchema)),
  pagination: s.optional(s.lazy(() => commonPaginationInternalSchema)),
};

export const listTransportationOptionsResponseInternalSchema: Schema<ListTransportationOptionsResponse> =
  s.object<ListTransportationOptionsResponse>(listTransportationOptionsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listTransportationOptionsResponseSchema: Schema<ListTransportationOptionsResponse> =
  s.lazySchema(() =>
    s.object<ListTransportationOptionsResponse>(
      {
        ...listTransportationOptionsResponseProperties,
        transportationOptions: s.array(s.lazy(() => commonTransportationOptionSchema)),
        pagination: s.optional(s.lazy(() => commonPaginationSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
