import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addressFulfillmentOutboundWfsInternalSchema,
  addressFulfillmentOutboundWfsSchema,
  type AddressFulfillmentOutboundWfs,
} from "./address-fulfillment-outbound-wfs.js";
import { shippingSpeedCategorySchema, type ShippingSpeedCategory } from "./shipping-speed-category.js";

export type UpdateFulfillmentOrderRequest = {
  displayableOrderComment?: string;
  shippingSpeedCategory?: ShippingSpeedCategory;
  destinationAddress?: AddressFulfillmentOutboundWfs;
  notificationEmails?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateFulfillmentOrderRequestProperties: s.Shape<UpdateFulfillmentOrderRequest> = {
  displayableOrderComment: s.optional(s.string()),
  shippingSpeedCategory: s.optional(s.lazy(() => shippingSpeedCategorySchema)),
  destinationAddress: s.optional(s.lazy(() => addressFulfillmentOutboundWfsInternalSchema)),
  notificationEmails: s.optional(s.array(s.string())),
};

export const updateFulfillmentOrderRequestInternalSchema: Schema<UpdateFulfillmentOrderRequest> =
  s.object<UpdateFulfillmentOrderRequest>(updateFulfillmentOrderRequestProperties, {
    additionalProperties: s.json(),
  });

export const updateFulfillmentOrderRequestSchema: Schema<UpdateFulfillmentOrderRequest> = s.lazySchema(() =>
  s.object<UpdateFulfillmentOrderRequest>(
    {
      ...updateFulfillmentOrderRequestProperties,
      destinationAddress: s.optional(s.lazy(() => addressFulfillmentOutboundWfsSchema)),
      notificationEmails: s.optional(s.array(s.string().check(s.email()))),
    },
    { additionalProperties: s.json() },
  ),
);
