import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressOrdersSchema, type AddressOrders } from "./address-orders.js";

/**
 * Shipping address for the purchase order. Do not log response bodies containing shipping
 * addresses.
 */
export type PayloadGetOrderAddressResponse = {
  /** Purchase order identifier assigned by Walmart. */
  purchaseOrderId?: string;
  /** Postal address associated with the order. */
  shippingAddress?: AddressOrders;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const payloadGetOrderAddressResponseSchema: Schema<PayloadGetOrderAddressResponse> =
  s.object<PayloadGetOrderAddressResponse>(
    {
      purchaseOrderId: s.optional(s.string()),
      shippingAddress: s.optional(s.lazy(() => addressOrdersSchema)),
    },
    { additionalProperties: s.json() },
  );
