import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fulfillmentOrderInternalSchema,
  fulfillmentOrderSchema,
  type FulfillmentOrder,
} from "./fulfillment-order.js";

export type ListAllFulfillmentOrdersResponse = {
  nextToken?: string;
  fulfillmentOrders?: FulfillmentOrder[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listAllFulfillmentOrdersResponseProperties: s.Shape<ListAllFulfillmentOrdersResponse> = {
  nextToken: s.optional(s.string()),
  fulfillmentOrders: s.optional(s.array(s.lazy(() => fulfillmentOrderInternalSchema))),
};

export const listAllFulfillmentOrdersResponseInternalSchema: Schema<ListAllFulfillmentOrdersResponse> =
  s.object<ListAllFulfillmentOrdersResponse>(listAllFulfillmentOrdersResponseProperties, {
    additionalProperties: s.json(),
  });

export const listAllFulfillmentOrdersResponseSchema: Schema<ListAllFulfillmentOrdersResponse> = s.lazySchema(
  () =>
    s.object<ListAllFulfillmentOrdersResponse>(
      {
        ...listAllFulfillmentOrdersResponseProperties,
        fulfillmentOrders: s.optional(s.array(s.lazy(() => fulfillmentOrderSchema))),
      },
      { additionalProperties: s.json() },
    ),
);
