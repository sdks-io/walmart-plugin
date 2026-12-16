import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addressFulfillmentOutboundWfsInternalSchema,
  addressFulfillmentOutboundWfsSchema,
  type AddressFulfillmentOutboundWfs,
} from "./address-fulfillment-outbound-wfs.js";
import { fulfillmentOrderStatusSchema, type FulfillmentOrderStatus } from "./fulfillment-order-status.js";
import { shippingSpeedCategorySchema, type ShippingSpeedCategory } from "./shipping-speed-category.js";

export type FulfillmentOrder = {
  /** Seller-defined order ID */
  sellerFulfillmentOrderId: string;
  marketplaceId?: string;
  /** Order ID shown to the recipient */
  displayableOrderId: string;
  displayableOrderDate?: Date;
  displayableOrderComment?: string;
  shippingSpeedCategory?: ShippingSpeedCategory;
  destinationAddress?: AddressFulfillmentOutboundWfs;
  fulfillmentOrderStatus: FulfillmentOrderStatus;
  statusUpdatedAt?: Date;
  notificationEmails?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const fulfillmentOrderProperties: s.Shape<FulfillmentOrder> = {
  sellerFulfillmentOrderId: s.string(),
  marketplaceId: s.optional(s.string()),
  displayableOrderId: s.string(),
  displayableOrderDate: s.optional(s.dateTime()),
  displayableOrderComment: s.optional(s.string()),
  shippingSpeedCategory: s.optional(s.lazy(() => shippingSpeedCategorySchema)),
  destinationAddress: s.optional(s.lazy(() => addressFulfillmentOutboundWfsInternalSchema)),
  fulfillmentOrderStatus: fulfillmentOrderStatusSchema,
  statusUpdatedAt: s.optional(s.dateTime()),
  notificationEmails: s.optional(s.array(s.string())),
};

export const fulfillmentOrderInternalSchema: Schema<FulfillmentOrder> = s.object<FulfillmentOrder>(
  fulfillmentOrderProperties,
  { additionalProperties: s.json() },
);

export const fulfillmentOrderSchema: Schema<FulfillmentOrder> = s.lazySchema(() =>
  s.object<FulfillmentOrder>(
    {
      ...fulfillmentOrderProperties,
      destinationAddress: s.optional(s.lazy(() => addressFulfillmentOutboundWfsSchema)),
      notificationEmails: s.optional(s.array(s.string().check(s.email()))),
    },
    { additionalProperties: s.json() },
  ),
);
