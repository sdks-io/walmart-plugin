import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { labelFormatSchema, type LabelFormat } from "./label-format.js";
import {
  shipmentRequestDetailsInternalSchema,
  shipmentRequestDetailsSchema,
  type ShipmentRequestDetails,
} from "./shipment-request-details.js";

export type CreateShipmentRequest = {
  shipmentRequestDetails: ShipmentRequestDetails;
  shippingServiceId: string;
  shippingServiceOfferId?: string;
  labelFormat?: LabelFormat;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createShipmentRequestProperties: s.Shape<CreateShipmentRequest> = {
  shipmentRequestDetails: shipmentRequestDetailsInternalSchema,
  shippingServiceId: s.string(),
  shippingServiceOfferId: s.optional(s.string()),
  labelFormat: s.optional(s.lazy(() => labelFormatSchema)),
};

export const createShipmentRequestInternalSchema: Schema<CreateShipmentRequest> =
  s.object<CreateShipmentRequest>(createShipmentRequestProperties, { additionalProperties: s.json() });

export const createShipmentRequestSchema: Schema<CreateShipmentRequest> = s.lazySchema(() =>
  s.object<CreateShipmentRequest>(
    {
      ...createShipmentRequestProperties,
      shipmentRequestDetails: shipmentRequestDetailsSchema,
    },
    { additionalProperties: s.json() },
  ),
);
