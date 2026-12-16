import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  prepInstructionFulfillmentInboundShipmentsSchema,
  type PrepInstructionFulfillmentInboundShipments,
} from "./prep-instruction-fulfillment-inbound-shipments.js";
import { prepOwnerSchema, type PrepOwner } from "./prep-owner.js";

/**
 * One preparation instruction for a shipment item, as returned by `getShipmentItems` (upstream
 * `PrepDetail`). Upstream documents `PrepInstruction`/`PrepOwner` on this particular schema as free
 * strings, but the v4 contract aligns them to the same `BAG`/`TAPE`/`WRAP`/`LABEL` and
 * `SELLER`/`WALMART` vocabulary formally enumerated elsewhere in this same upstream spec
 * (`listInboundPlanItems`'s `PrepInstruction` schema) -- safe to enforce as a hard enum here since
 * this is a net-new v4 response shape.
 */
export type ShipmentItemPrepDetail = {
  /** Type of preparation required. Possible values: BAG, TAPE, WRAP, LABEL. */
  prepInstruction?: PrepInstructionFulfillmentInboundShipments;
  /** Party responsible for the prep. Possible values: SELLER, WALMART. */
  prepOwner?: PrepOwner;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shipmentItemPrepDetailSchema: Schema<ShipmentItemPrepDetail> = s.object<ShipmentItemPrepDetail>(
  {
    prepInstruction: s.optional(s.lazy(() => prepInstructionFulfillmentInboundShipmentsSchema)),
    prepOwner: s.optional(s.lazy(() => prepOwnerSchema)),
  },
  { additionalProperties: s.json() },
);
