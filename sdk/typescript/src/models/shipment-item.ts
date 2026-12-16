import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shipmentItemPrepDetailSchema, type ShipmentItemPrepDetail } from "./shipment-item-prep-detail.js";

/**
 * Item information for a shipment, as returned by `getShipmentItems` (aligned with the Inbound
 * Order Workflow upstream `ShipmentItem` shape).
 */
export type ShipmentItem = {
  /** The shipment this item row belongs to (upstream ShipmentId). */
  shipmentId?: string;
  /** The seller's SKU for this item (upstream sku; Amazon SP-API-parity name SellerSKU). */
  sellerSku: string;
  /**
   * Walmart Fulfillment Network SKU for this item (upstream reuses the legacy `gtin` field slot to
   * carry this value; Amazon SP-API-parity name FulfillmentNetworkSKU).
   */
  fulfillmentNetworkSku?: string;
  /** Quantity of this item shipped (upstream QuantityShipped). */
  quantityShipped?: number;
  /** Quantity of this item received (upstream QuantityReceived). */
  quantityReceived?: number;
  /** Quantity of this item per inner pack/case (upstream QuantityInCase). */
  quantityInCase?: number;
  /** Release date, ISO 8601 date format YYYY-MM-DD (upstream ReleaseDate). */
  releaseDate?: string;
  /** Preparation instructions for this item (upstream PrepDetailsList). */
  prepDetails?: ShipmentItemPrepDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shipmentItemSchema: Schema<ShipmentItem> = s.object<ShipmentItem>(
  {
    shipmentId: s.optional(s.string()),
    sellerSku: s.string(),
    fulfillmentNetworkSku: s.optional(s.string()),
    quantityShipped: s.optional(s.int()),
    quantityReceived: s.optional(s.int()),
    quantityInCase: s.optional(s.int()),
    releaseDate: s.optional(s.string()),
    prepDetails: s.optional(s.array(s.lazy(() => shipmentItemPrepDetailSchema))),
    _keysMap: {
      fulfillmentNetworkSku: "fulfillmentNetworkSKU",
    },
  },
  { additionalProperties: s.json() },
);
