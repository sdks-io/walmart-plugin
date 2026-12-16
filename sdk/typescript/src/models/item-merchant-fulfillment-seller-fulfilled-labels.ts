import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ItemMerchantFulfillmentSellerFulfilledLabels = {
  orderItemId: string;
  quantity: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const itemMerchantFulfillmentSellerFulfilledLabelsProperties: s.Shape<ItemMerchantFulfillmentSellerFulfilledLabels> =
  {
    orderItemId: s.string(),
    quantity: s.int(),
  };

export const itemMerchantFulfillmentSellerFulfilledLabelsInternalSchema: Schema<ItemMerchantFulfillmentSellerFulfilledLabels> =
  s.object<ItemMerchantFulfillmentSellerFulfilledLabels>(
    itemMerchantFulfillmentSellerFulfilledLabelsProperties,
    { additionalProperties: s.json() },
  );

export const itemMerchantFulfillmentSellerFulfilledLabelsSchema: Schema<ItemMerchantFulfillmentSellerFulfilledLabels> =
  s.lazySchema(() =>
    s.object<ItemMerchantFulfillmentSellerFulfilledLabels>(
      {
        ...itemMerchantFulfillmentSellerFulfilledLabelsProperties,
        quantity: s.int().check(s.gte(1)),
      },
      { additionalProperties: s.json() },
    ),
  );
