import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  payloadGetOrderItemsResponseSchema,
  type PayloadGetOrderItemsResponse,
} from "./payload-get-order-items-response.js";

/** Response containing the requested order's line items. */
export type GetOrderItemsResponse = {
  /** Payload containing the purchase order ID and line items. */
  payload?: PayloadGetOrderItemsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOrderItemsResponseSchema: Schema<GetOrderItemsResponse> = s.object<GetOrderItemsResponse>(
  {
    payload: s.optional(s.lazy(() => payloadGetOrderItemsResponseSchema)),
  },
  { additionalProperties: s.json() },
);
