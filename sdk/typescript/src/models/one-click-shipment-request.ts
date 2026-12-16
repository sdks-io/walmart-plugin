import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addressMerchantFulfillmentSellerFulfilledLabelsSchema,
  type AddressMerchantFulfillmentSellerFulfilledLabels,
} from "./address-merchant-fulfillment-seller-fulfilled-labels.js";
import { channelDetailsSchema, type ChannelDetails } from "./channel-details.js";
import { packageInternalSchema, packageSchema, type Package } from "./package.js";
import {
  requestedDocumentSpecificationSchema,
  type RequestedDocumentSpecification,
} from "./requested-document-specification.js";
import {
  requestedValueAddedServiceSchema,
  type RequestedValueAddedService,
} from "./requested-value-added-service.js";
import { serviceSelectionSchema, type ServiceSelection } from "./service-selection.js";

export type OneClickShipmentRequest = {
  shipTo: AddressMerchantFulfillmentSellerFulfilledLabels;
  shipFrom: AddressMerchantFulfillmentSellerFulfilledLabels;
  returnTo?: AddressMerchantFulfillmentSellerFulfilledLabels;
  shipDate?: Date;
  packages: Package[];
  /**
   * Optional seller-supplied filter to restrict the rate quote to a specific carrier(s) and/or
   * service(s).
   */
  serviceSelection: ServiceSelection;
  valueAddedServices?: RequestedValueAddedService[];
  requestedDocumentSpecification: RequestedDocumentSpecification;
  channelDetails: ChannelDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const oneClickShipmentRequestProperties: s.Shape<OneClickShipmentRequest> = {
  shipTo: addressMerchantFulfillmentSellerFulfilledLabelsSchema,
  shipFrom: addressMerchantFulfillmentSellerFulfilledLabelsSchema,
  returnTo: s.optional(s.lazy(() => addressMerchantFulfillmentSellerFulfilledLabelsSchema)),
  shipDate: s.optional(s.dateTime()),
  packages: s.array(s.lazy(() => packageInternalSchema)),
  serviceSelection: serviceSelectionSchema,
  valueAddedServices: s.optional(s.array(s.lazy(() => requestedValueAddedServiceSchema))),
  requestedDocumentSpecification: requestedDocumentSpecificationSchema,
  channelDetails: channelDetailsSchema,
};

export const oneClickShipmentRequestInternalSchema: Schema<OneClickShipmentRequest> =
  s.object<OneClickShipmentRequest>(oneClickShipmentRequestProperties, { additionalProperties: s.json() });

export const oneClickShipmentRequestSchema: Schema<OneClickShipmentRequest> = s.lazySchema(() =>
  s.object<OneClickShipmentRequest>(
    {
      ...oneClickShipmentRequestProperties,
      packages: s.array(s.lazy(() => packageSchema)).check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
