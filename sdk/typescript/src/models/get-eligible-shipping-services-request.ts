import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  shipmentRequestDetailsInternalSchema,
  shipmentRequestDetailsSchema,
  type ShipmentRequestDetails,
} from "./shipment-request-details.js";

export type GetEligibleShippingServicesRequest = {
  shipmentRequestDetails: ShipmentRequestDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getEligibleShippingServicesRequestProperties: s.Shape<GetEligibleShippingServicesRequest> = {
  shipmentRequestDetails: shipmentRequestDetailsInternalSchema,
};

export const getEligibleShippingServicesRequestInternalSchema: Schema<GetEligibleShippingServicesRequest> =
  s.object<GetEligibleShippingServicesRequest>(getEligibleShippingServicesRequestProperties, {
    additionalProperties: s.json(),
  });

export const getEligibleShippingServicesRequestSchema: Schema<GetEligibleShippingServicesRequest> =
  s.lazySchema(() =>
    s.object<GetEligibleShippingServicesRequest>(
      {
        ...getEligibleShippingServicesRequestProperties,
        shipmentRequestDetails: shipmentRequestDetailsSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
