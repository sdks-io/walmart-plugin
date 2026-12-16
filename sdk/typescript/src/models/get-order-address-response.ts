import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  payloadGetOrderAddressResponseSchema,
  type PayloadGetOrderAddressResponse,
} from "./payload-get-order-address-response.js";

/** Order identifier and shipping address. */
export type GetOrderAddressResponse = {
  /**
   * Shipping address for the purchase order. Do not log response bodies containing shipping
   * addresses.
   */
  payload?: PayloadGetOrderAddressResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOrderAddressResponseSchema: Schema<GetOrderAddressResponse> =
  s.object<GetOrderAddressResponse>(
    {
      payload: s.optional(s.lazy(() => payloadGetOrderAddressResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
