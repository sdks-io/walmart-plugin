import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateFulfillmentOrderItem = {
  sellerSku: string;
  sellerFulfillmentOrderItemId: string;
  quantity: number;
  giftMessage?: string;
  displayableComment?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createFulfillmentOrderItemProperties: s.Shape<CreateFulfillmentOrderItem> = {
  sellerSku: s.string(),
  sellerFulfillmentOrderItemId: s.string(),
  quantity: s.int(),
  giftMessage: s.optional(s.string()),
  displayableComment: s.optional(s.string()),
};

export const createFulfillmentOrderItemInternalSchema: Schema<CreateFulfillmentOrderItem> =
  s.object<CreateFulfillmentOrderItem>(createFulfillmentOrderItemProperties, {
    additionalProperties: s.json(),
  });

export const createFulfillmentOrderItemSchema: Schema<CreateFulfillmentOrderItem> = s.lazySchema(() =>
  s.object<CreateFulfillmentOrderItem>(
    {
      ...createFulfillmentOrderItemProperties,
      sellerFulfillmentOrderItemId: s.string().check(s.maxLength(50)),
      quantity: s.int().check(s.gte(1)),
      giftMessage: s.optional(s.string().check(s.maxLength(512))),
      displayableComment: s.optional(s.string().check(s.maxLength(250))),
    },
    { additionalProperties: s.json() },
  ),
);
