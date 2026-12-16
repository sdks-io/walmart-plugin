import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  shipmentItemByShipmentIdPrepDetailSchema,
  type ShipmentItemByShipmentIdPrepDetail,
} from "./shipment-item-by-shipment-id-prep-detail.js";

/**
 * Item information for a confirmed inbound shipment, looked up directly by shipment identifier (v0
 * lookup; no inboundPlanId required).
 */
export type ShipmentItemByShipmentId = {
  /**
   * The merchant SKU, a merchant-supplied identifier for a specific SKU (upstream Inbound Order
   * Workflow `sku`; also referred to as `sellerSku` in Amazon SP-API-parity contexts).
   */
  msku: string;
  /**
   * Walmart Fulfillment Network SKU (FNSKU) -- a WFS-assigned identifier for this item within the
   * fulfillment network. Upstream reuses the legacy `gtin` field slot to carry this value (also
   * referred to as `FulfillmentNetworkSKU` in Amazon SP-API-parity contexts).
   */
  fnsku?: string;
  /** The quantity of this item shipped. */
  quantityShipped: number;
  /** The quantity of this item received at the fulfillment center. */
  quantityReceived?: number;
  /** The item quantity per inner pack / case. */
  quantityInCase?: number;
  /** Expected delivery date, in ISO 8601 date format with pattern `YYYY-MM-DD`. */
  releaseDate?: string;
  /**
   * Preparation instructions for this item. WFS currently supports LABEL and BAG (Polybagging)
   * only.
   */
  prepDetails?: ShipmentItemByShipmentIdPrepDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const shipmentItemByShipmentIdProperties: s.Shape<ShipmentItemByShipmentId> = {
  msku: s.string(),
  fnsku: s.optional(s.string()),
  quantityShipped: s.int(),
  quantityReceived: s.optional(s.int()),
  quantityInCase: s.optional(s.int()),
  releaseDate: s.optional(s.string()),
  prepDetails: s.optional(s.array(s.lazy(() => shipmentItemByShipmentIdPrepDetailSchema))),
};

export const shipmentItemByShipmentIdInternalSchema: Schema<ShipmentItemByShipmentId> =
  s.object<ShipmentItemByShipmentId>(shipmentItemByShipmentIdProperties, { additionalProperties: s.json() });

export const shipmentItemByShipmentIdSchema: Schema<ShipmentItemByShipmentId> = s.lazySchema(() =>
  s.object<ShipmentItemByShipmentId>(
    {
      ...shipmentItemByShipmentIdProperties,
      msku: s.string().check(s.minLength(1), s.maxLength(255)),
      quantityShipped: s.int().check(s.gte(0)),
      quantityReceived: s.optional(s.int().check(s.gte(0))),
      quantityInCase: s.optional(s.int().check(s.gte(0))),
    },
    { additionalProperties: s.json() },
  ),
);
