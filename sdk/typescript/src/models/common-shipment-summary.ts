import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Summary information about a shipment. */
export type CommonShipmentSummary = {
  /** Identifier of a shipment. A shipment contains the boxes and units being inbounded. */
  shipmentId: string;
  /**
   * The status of a shipment. Possible values: `PENDING_SHIPMENT_DETAILS`, `CARRIER_PENDING`,
   * `TRACKING_NEEDED`, `ISSUES`, `OUT_FOR_DELIVERY`, `AWAITING_TRANSIT`, `IN_TRANSIT`,
   * `TRANSFER_IN_PROGRESS`, `ARRIVED`, `RECEIVING`, `COMPLETED`, `CANCELLED`, `CLOSED`,
   * `UNCONFIRMED`, `PROCESSING`. (aligned with the Inbound Order Workflow upstream vocabulary)
   */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonShipmentSummaryProperties: s.Shape<CommonShipmentSummary> = {
  shipmentId: s.string(),
  status: s.string(),
};

export const commonShipmentSummaryInternalSchema: Schema<CommonShipmentSummary> =
  s.object<CommonShipmentSummary>(commonShipmentSummaryProperties, { additionalProperties: s.json() });

export const commonShipmentSummarySchema: Schema<CommonShipmentSummary> = s.lazySchema(() =>
  s.object<CommonShipmentSummary>(
    {
      ...commonShipmentSummaryProperties,
      shipmentId: s.string().check(s.minLength(1), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      status: s.string().check(s.minLength(1), s.maxLength(1024)),
    },
    { additionalProperties: s.json() },
  ),
);
