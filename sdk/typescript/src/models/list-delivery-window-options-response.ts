import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonDeliveryWindowOptionInternalSchema,
  commonDeliveryWindowOptionSchema,
  type CommonDeliveryWindowOption,
} from "./common-delivery-window-option.js";
import {
  commonPaginationInternalSchema,
  commonPaginationSchema,
  type CommonPagination,
} from "./common-pagination.js";

/** The `listDeliveryWindowOptions` response. */
export type ListDeliveryWindowOptionsResponse = {
  /** Delivery window options generated for the shipment. */
  deliveryWindowOptions: CommonDeliveryWindowOption[];
  /** Contains tokens to fetch from a certain page. */
  pagination?: CommonPagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listDeliveryWindowOptionsResponseProperties: s.Shape<ListDeliveryWindowOptionsResponse> = {
  deliveryWindowOptions: s.array(s.lazy(() => commonDeliveryWindowOptionInternalSchema)),
  pagination: s.optional(s.lazy(() => commonPaginationInternalSchema)),
};

export const listDeliveryWindowOptionsResponseInternalSchema: Schema<ListDeliveryWindowOptionsResponse> =
  s.object<ListDeliveryWindowOptionsResponse>(listDeliveryWindowOptionsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listDeliveryWindowOptionsResponseSchema: Schema<ListDeliveryWindowOptionsResponse> =
  s.lazySchema(() =>
    s.object<ListDeliveryWindowOptionsResponse>(
      {
        ...listDeliveryWindowOptionsResponseProperties,
        deliveryWindowOptions: s.array(s.lazy(() => commonDeliveryWindowOptionSchema)),
        pagination: s.optional(s.lazy(() => commonPaginationSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
