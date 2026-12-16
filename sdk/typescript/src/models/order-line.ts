import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fulfillmentOptionSchema, type FulfillmentOption } from "./fulfillment-option.js";
import { lineStatusSchema, type LineStatus } from "./line-status.js";
import { moneySchema, type Money } from "./money.js";
import { quantityWithUnitSchema, type QuantityWithUnit } from "./quantity-with-unit.js";

/** Item, quantity, price, and fulfillment details for a line in a purchase order. */
export type OrderLine = {
  /** Line identifier within the purchase order. */
  lineNumber: string;
  /** Seller SKU identifying the item. */
  sellerSku: string;
  /** Walmart item identifier. */
  walmartItemId?: string;
  /** Name of the ordered product. */
  productName?: string;
  /** Quantity ordered for this line. */
  quantity: QuantityWithUnit;
  /** Price of the item on the order line. */
  itemPrice: Money;
  /** Current status of the order line. */
  lineStatus?: LineStatus;
  /** Walmart ship node identifier for Walmart Fulfillment Services (WFS) orders. */
  shipNode?: string;
  /** Fulfillment option associated with the order line. */
  fulfillmentOption?: FulfillmentOption;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orderLineSchema: Schema<OrderLine> = s.object<OrderLine>(
  {
    lineNumber: s.string(),
    sellerSku: s.string(),
    walmartItemId: s.optional(s.string()),
    productName: s.optional(s.string()),
    quantity: quantityWithUnitSchema,
    itemPrice: moneySchema,
    lineStatus: s.optional(s.lazy(() => lineStatusSchema)),
    shipNode: s.optional(s.string()),
    fulfillmentOption: s.optional(s.lazy(() => fulfillmentOptionSchema)),
  },
  { additionalProperties: s.json() },
);
