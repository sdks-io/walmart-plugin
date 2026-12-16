import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetFulfillmentPreviewItem = {
  sellerSku: string;
  quantity: number;
  sellerFulfillmentOrderItemId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getFulfillmentPreviewItemProperties: s.Shape<GetFulfillmentPreviewItem> = {
  sellerSku: s.string(),
  quantity: s.int(),
  sellerFulfillmentOrderItemId: s.string(),
};

export const getFulfillmentPreviewItemInternalSchema: Schema<GetFulfillmentPreviewItem> =
  s.object<GetFulfillmentPreviewItem>(getFulfillmentPreviewItemProperties, {
    additionalProperties: s.json(),
  });

export const getFulfillmentPreviewItemSchema: Schema<GetFulfillmentPreviewItem> = s.lazySchema(() =>
  s.object<GetFulfillmentPreviewItem>(
    {
      ...getFulfillmentPreviewItemProperties,
      quantity: s.int().check(s.gte(1)),
    },
    { additionalProperties: s.json() },
  ),
);
