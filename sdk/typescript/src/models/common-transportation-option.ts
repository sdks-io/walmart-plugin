import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonCarrierAppointmentSchema,
  type CommonCarrierAppointment,
} from "./common-carrier-appointment.js";
import { commonCarrierInternalSchema, commonCarrierSchema, type CommonCarrier } from "./common-carrier.js";
import { commonQuoteInternalSchema, commonQuoteSchema, type CommonQuote } from "./common-quote.js";

/** Contains information pertaining to a transportation option and the related carrier. */
export type CommonTransportationOption = {
  /** The carrier for the inbound shipment. */
  carrier: CommonCarrier;
  /** Contains details for a transportation carrier appointment. */
  carrierAppointment?: CommonCarrierAppointment;
  /** Identifies a list of preconditions for confirming the transportation option. */
  preconditions: string[];
  /** The estimated shipping cost associated with the transportation option. */
  quote?: CommonQuote;
  /** Identifier of a shipment. */
  shipmentId: string;
  /**
   * Mode of shipment transportation, passed through from the Inbound Order Workflow upstream as-is.
   * Possible values: `PARCEL`, `LTL`, `FTL`.
   */
  shippingMode: string;
  /**
   * Shipping program for the option. Possible values: `WALMART_PREFERRED_CARRIER` (the Walmart
   * Preferred Carrier program), `USE_YOUR_OWN_CARRIER`.
   */
  shippingSolution: string;
  /** Identifier of a transportation option. */
  transportationOptionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonTransportationOptionProperties: s.Shape<CommonTransportationOption> = {
  carrier: commonCarrierInternalSchema,
  carrierAppointment: s.optional(s.lazy(() => commonCarrierAppointmentSchema)),
  preconditions: s.array(s.string()),
  quote: s.optional(s.lazy(() => commonQuoteInternalSchema)),
  shipmentId: s.string(),
  shippingMode: s.string(),
  shippingSolution: s.string(),
  transportationOptionId: s.string(),
};

export const commonTransportationOptionInternalSchema: Schema<CommonTransportationOption> =
  s.object<CommonTransportationOption>(commonTransportationOptionProperties, {
    additionalProperties: s.json(),
  });

export const commonTransportationOptionSchema: Schema<CommonTransportationOption> = s.lazySchema(() =>
  s.object<CommonTransportationOption>(
    {
      ...commonTransportationOptionProperties,
      carrier: commonCarrierSchema,
      quote: s.optional(s.lazy(() => commonQuoteSchema)),
      shipmentId: s.string().check(s.minLength(1), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      shippingMode: s.string().check(s.minLength(1), s.maxLength(1024)),
      shippingSolution: s.string().check(s.minLength(1), s.maxLength(1024)),
      transportationOptionId: s.string().check(s.minLength(1), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
    },
    { additionalProperties: s.json() },
  ),
);
