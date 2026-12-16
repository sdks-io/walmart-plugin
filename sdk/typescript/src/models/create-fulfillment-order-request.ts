import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addressFulfillmentOutboundWfsInternalSchema,
  addressFulfillmentOutboundWfsSchema,
  type AddressFulfillmentOutboundWfs,
} from "./address-fulfillment-outbound-wfs.js";
import {
  createFulfillmentOrderItemInternalSchema,
  createFulfillmentOrderItemSchema,
  type CreateFulfillmentOrderItem,
} from "./create-fulfillment-order-item.js";
import { shippingSpeedCategorySchema, type ShippingSpeedCategory } from "./shipping-speed-category.js";

export type CreateFulfillmentOrderRequest = {
  marketplaceId?: string;
  sellerFulfillmentOrderId: string;
  displayableOrderId: string;
  displayableOrderDate: Date;
  displayableOrderComment?: string;
  shippingSpeedCategory: ShippingSpeedCategory;
  destinationAddress: AddressFulfillmentOutboundWfs;
  items: CreateFulfillmentOrderItem[];
  notificationEmails?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createFulfillmentOrderRequestProperties: s.Shape<CreateFulfillmentOrderRequest> = {
  marketplaceId: s.optional(s.string()),
  sellerFulfillmentOrderId: s.string(),
  displayableOrderId: s.string(),
  displayableOrderDate: s.dateTime(),
  displayableOrderComment: s.optional(s.string()),
  shippingSpeedCategory: shippingSpeedCategorySchema,
  destinationAddress: addressFulfillmentOutboundWfsInternalSchema,
  items: s.array(s.lazy(() => createFulfillmentOrderItemInternalSchema)),
  notificationEmails: s.optional(s.array(s.string())),
};

export const createFulfillmentOrderRequestInternalSchema: Schema<CreateFulfillmentOrderRequest> =
  s.object<CreateFulfillmentOrderRequest>(createFulfillmentOrderRequestProperties, {
    additionalProperties: s.json(),
  });

export const createFulfillmentOrderRequestSchema: Schema<CreateFulfillmentOrderRequest> = s.lazySchema(() =>
  s.object<CreateFulfillmentOrderRequest>(
    {
      ...createFulfillmentOrderRequestProperties,
      sellerFulfillmentOrderId: s.string().check(s.maxLength(40)),
      displayableOrderId: s.string().check(s.maxLength(40)),
      displayableOrderComment: s.optional(s.string().check(s.maxLength(1000))),
      destinationAddress: addressFulfillmentOutboundWfsSchema,
      items: s.array(s.lazy(() => createFulfillmentOrderItemSchema)),
      notificationEmails: s.optional(s.array(s.string().check(s.email()))),
    },
    { additionalProperties: s.json() },
  ),
);
