import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addressMerchantFulfillmentSellerFulfilledLabelsSchema,
  type AddressMerchantFulfillmentSellerFulfilledLabels,
} from "./address-merchant-fulfillment-seller-fulfilled-labels.js";
import { channelDetailsSchema, type ChannelDetails } from "./channel-details.js";
import { packageInternalSchema, packageSchema, type Package } from "./package.js";
import {
  requestedValueAddedServiceSchema,
  type RequestedValueAddedService,
} from "./requested-value-added-service.js";
import { serviceSelectionSchema, type ServiceSelection } from "./service-selection.js";

export type GetRatesRequest = {
  shipTo: AddressMerchantFulfillmentSellerFulfilledLabels;
  shipFrom: AddressMerchantFulfillmentSellerFulfilledLabels;
  returnTo?: AddressMerchantFulfillmentSellerFulfilledLabels;
  /** When the shipment will be tendered to the carrier. */
  shipDate?: Date;
  packages: Package[];
  channelDetails: ChannelDetails;
  /**
   * Optional seller-supplied filter to restrict the rate quote to a specific carrier(s) and/or
   * service(s).
   */
  serviceSelection?: ServiceSelection;
  valueAddedServices?: RequestedValueAddedService[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getRatesRequestProperties: s.Shape<GetRatesRequest> = {
  shipTo: addressMerchantFulfillmentSellerFulfilledLabelsSchema,
  shipFrom: addressMerchantFulfillmentSellerFulfilledLabelsSchema,
  returnTo: s.optional(s.lazy(() => addressMerchantFulfillmentSellerFulfilledLabelsSchema)),
  shipDate: s.optional(s.dateTime()),
  packages: s.array(s.lazy(() => packageInternalSchema)),
  channelDetails: channelDetailsSchema,
  serviceSelection: s.optional(s.lazy(() => serviceSelectionSchema)),
  valueAddedServices: s.optional(s.array(s.lazy(() => requestedValueAddedServiceSchema))),
};

export const getRatesRequestInternalSchema: Schema<GetRatesRequest> = s.object<GetRatesRequest>(
  getRatesRequestProperties,
  { additionalProperties: s.json() },
);

export const getRatesRequestSchema: Schema<GetRatesRequest> = s.lazySchema(() =>
  s.object<GetRatesRequest>(
    {
      ...getRatesRequestProperties,
      packages: s.array(s.lazy(() => packageSchema)).check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
