import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commonAddressInternalSchema, commonAddressSchema, type CommonAddress } from "./common-address.js";
import { labelPrepTypeSchema, type LabelPrepType } from "./label-prep-type.js";
import {
  shipmentBoxContentsSourceSchema,
  type ShipmentBoxContentsSource,
} from "./shipment-box-contents-source.js";
import { shipmentStatusSchema, type ShipmentStatus } from "./shipment-status.js";

/**
 * Summary details for a single shipment, as returned by `getShipments` (aligned with the Inbound
 * Order Workflow upstream `ShipmentData` shape). A deliberately smaller/flatter shape than the full
 * `Shipment` returned by `getShipment` -- upstream's list-search endpoint returns only these
 * fields, not the full shipment detail.
 */
export type ShipmentSummary = {
  /** Identifier of the shipment (external reference id) (upstream ShipmentId). */
  shipmentId: string;
  /** Specific details to identify a place. */
  shipFromAddress?: CommonAddress;
  /**
   * The Ship Node identifier for the destination fulfillment center (upstream
   * DestinationFulfillmentCenterId).
   */
  destinationFulfillmentCenterId?: string;
  /**
   * The status of a shipment, as returned by `getShipments` (upstream `ShipmentStatusList` /
   * `ShipmentData.ShipmentStatus`). A hard enum here is safe -- this is a net-new v4 response shape
   * with no pre-existing consumers, unlike the free-string `Shipment.status` field on the
   * `getShipment` sibling op (which carries the same vocabulary PLUS `UNCONFIRMED`, kept as a free
   * string there for that op's own historical reasons).
   */
  status?: ShipmentStatus;
  /**
   * Labeling requirement for the shipment (upstream `LabelPrepType`). NOTE : upstream renamed the
   * first value from `NO_LABEL` to `SELLER_LABEL` -- same meaning (seller supplies their own
   * label), clearer name.
   */
  labelPrepType?: LabelPrepType;
  /** Whether cases are required for this shipment (upstream AreCasesRequired). */
  areCasesRequired?: boolean;
  /**
   * The confirmed need-by / estimated delivery date for the shipment, ISO 8601 datetime (upstream
   * ConfirmedNeedByDate).
   */
  confirmedNeedByDate?: string;
  /**
   * How box contents were declared for this shipment (upstream `BoxContentsSource`). NOTE: distinct
   * vocabulary from the shared `BoxContentInformationSource` enum used on `Box` -- that schema
   * models a DIFFERENT upstream concept (box-level packing-plan input) with its own
   * `BOX_CONTENT_PROVIDED`/`MANUAL_PROCESS`/`BARCODE_2D` values; do not conflate the two.
   */
  boxContentsSource?: ShipmentBoxContentsSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const shipmentSummaryProperties: s.Shape<ShipmentSummary> = {
  shipmentId: s.string(),
  shipFromAddress: s.optional(s.lazy(() => commonAddressInternalSchema)),
  destinationFulfillmentCenterId: s.optional(s.string()),
  status: s.optional(s.lazy(() => shipmentStatusSchema)),
  labelPrepType: s.optional(s.lazy(() => labelPrepTypeSchema)),
  areCasesRequired: s.optional(s.boolean()),
  confirmedNeedByDate: s.optional(s.string()),
  boxContentsSource: s.optional(s.lazy(() => shipmentBoxContentsSourceSchema)),
};

export const shipmentSummaryInternalSchema: Schema<ShipmentSummary> = s.object<ShipmentSummary>(
  shipmentSummaryProperties,
  { additionalProperties: s.json() },
);

export const shipmentSummarySchema: Schema<ShipmentSummary> = s.lazySchema(() =>
  s.object<ShipmentSummary>(
    {
      ...shipmentSummaryProperties,
      shipFromAddress: s.optional(s.lazy(() => commonAddressSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
