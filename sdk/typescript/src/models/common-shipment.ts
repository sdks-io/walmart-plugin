import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonContactInformationInternalSchema,
  commonContactInformationSchema,
  type CommonContactInformation,
} from "./common-contact-information.js";
import { commonDatesSchema, type CommonDates } from "./common-dates.js";
import {
  commonFreightInformationInternalSchema,
  commonFreightInformationSchema,
  type CommonFreightInformation,
} from "./common-freight-information.js";
import {
  commonSelectedDeliveryWindowInternalSchema,
  commonSelectedDeliveryWindowSchema,
  type CommonSelectedDeliveryWindow,
} from "./common-selected-delivery-window.js";
import {
  commonSelfShipAppointmentDetailsInternalSchema,
  commonSelfShipAppointmentDetailsSchema,
  type CommonSelfShipAppointmentDetails,
} from "./common-self-ship-appointment-details.js";
import {
  commonShipmentDestinationInternalSchema,
  commonShipmentDestinationSchema,
  type CommonShipmentDestination,
} from "./common-shipment-destination.js";
import {
  commonShipmentSourceInternalSchema,
  commonShipmentSourceSchema,
  type CommonShipmentSource,
} from "./common-shipment-source.js";
import {
  commonTrackingDetailsInternalSchema,
  commonTrackingDetailsSchema,
  type CommonTrackingDetails,
} from "./common-tracking-details.js";

/** Contains information pertaining to a shipment in an inbound plan. */
export type CommonShipment = {
  /** The seller's contact information. */
  contactInformation?: CommonContactInformation;
  /** Specifies the date that the seller expects their shipment will be shipped. */
  dates?: CommonDates;
  /** The Walmart Ship Node address and warehouse ID. */
  destination: CommonShipmentDestination;
  /** Freight information describes the SKUs that are in transit. */
  freightInformation?: CommonFreightInformation;
  /** The name of the shipment. */
  name?: string;
  /** The identifier of a placement option. */
  placementOptionId: string;
  /** Selected delivery window attributes. */
  selectedDeliveryWindow?: CommonSelectedDeliveryWindow;
  /** Identifier of a transportation option. */
  selectedTransportationOptionId?: string;
  /** List of self ship appointment details. */
  selfShipAppointmentDetails?: CommonSelfShipAppointmentDetails[];
  /** The confirmed shipment ID which shows up on labels. */
  shipmentConfirmationId?: string;
  /** Identifier of a shipment. */
  shipmentId: string;
  /** Specifies the 'ship from' address for the shipment. */
  source: CommonShipmentSource;
  /**
   * The status of a shipment. Possible values: `PENDING_SHIPMENT_DETAILS`, `CARRIER_PENDING`,
   * `TRACKING_NEEDED`, `ISSUES`, `OUT_FOR_DELIVERY`, `AWAITING_TRANSIT`, `IN_TRANSIT`,
   * `TRANSFER_IN_PROGRESS`, `ARRIVED`, `RECEIVING`, `COMPLETED`, `CANCELLED`, `CLOSED`,
   * `UNCONFIRMED`, `PROCESSING`. (aligned with the Inbound Order Workflow upstream vocabulary)
   */
  status?: string;
  /** Tracking information for LTL and SPD shipments. */
  trackingDetails?: CommonTrackingDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonShipmentProperties: s.Shape<CommonShipment> = {
  contactInformation: s.optional(s.lazy(() => commonContactInformationInternalSchema)),
  dates: s.optional(s.lazy(() => commonDatesSchema)),
  destination: commonShipmentDestinationInternalSchema,
  freightInformation: s.optional(s.lazy(() => commonFreightInformationInternalSchema)),
  name: s.optional(s.string()),
  placementOptionId: s.string(),
  selectedDeliveryWindow: s.optional(s.lazy(() => commonSelectedDeliveryWindowInternalSchema)),
  selectedTransportationOptionId: s.optional(s.string()),
  selfShipAppointmentDetails: s.optional(
    s.array(s.lazy(() => commonSelfShipAppointmentDetailsInternalSchema)),
  ),
  shipmentConfirmationId: s.optional(s.string()),
  shipmentId: s.string(),
  source: commonShipmentSourceInternalSchema,
  status: s.optional(s.string()),
  trackingDetails: s.optional(s.lazy(() => commonTrackingDetailsInternalSchema)),
};

export const commonShipmentInternalSchema: Schema<CommonShipment> = s.object<CommonShipment>(
  commonShipmentProperties,
  { additionalProperties: s.json() },
);

export const commonShipmentSchema: Schema<CommonShipment> = s.lazySchema(() =>
  s.object<CommonShipment>(
    {
      ...commonShipmentProperties,
      contactInformation: s.optional(s.lazy(() => commonContactInformationSchema)),
      destination: commonShipmentDestinationSchema,
      freightInformation: s.optional(s.lazy(() => commonFreightInformationSchema)),
      placementOptionId: s.string().check(s.minLength(1), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      selectedDeliveryWindow: s.optional(s.lazy(() => commonSelectedDeliveryWindowSchema)),
      selectedTransportationOptionId: s.optional(
        s.string().check(s.minLength(38), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      ),
      selfShipAppointmentDetails: s.optional(s.array(s.lazy(() => commonSelfShipAppointmentDetailsSchema))),
      shipmentConfirmationId: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
      shipmentId: s.string().check(s.minLength(1), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      source: commonShipmentSourceSchema,
      status: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
      trackingDetails: s.optional(s.lazy(() => commonTrackingDetailsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
