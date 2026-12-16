import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conditionTypeProductPricingSchema,
  type ConditionTypeProductPricing,
} from "./condition-type-product-pricing.js";
import { customerTypeSchema, type CustomerType } from "./customer-type.js";
import { httpMethodEnumSchema, type HttpMethodEnum } from "./http-method-enum.js";

/** Request parameters for one `getListingOffers` operation in the batch. */
export type ListingOffersRequest = {
  /** Resource path of the operation being called in the batch, without query parameters. */
  uri: string;
  /** HTTP method used for the individual API request in the batch. */
  method: HttpMethodEnum;
  /** Additional HTTP headers to send with an individual batch request. */
  headers?: Record<string, unknown>;
  /** Indicates the item condition. Possible values are `New`, `Restored`, and `Pre-Owned`. */
  itemCondition: ConditionTypeProductPricing;
  /** Indicates whether to request `Consumer` or `Business` offers. The default is `Consumer`. */
  customerType?: CustomerType;
  /** Seller stock keeping unit (SKU) that identifies the item. */
  sellerSku: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listingOffersRequestSchema: Schema<ListingOffersRequest> = s.object<ListingOffersRequest>(
  {
    uri: s.string(),
    method: httpMethodEnumSchema,
    headers: s.optional(s.record(s.string(), s.unknown())),
    itemCondition: conditionTypeProductPricingSchema,
    customerType: s.optional(s.lazy(() => customerTypeSchema)),
    sellerSku: s.string(),
    _keysMap: {
      itemCondition: "ItemCondition",
      customerType: "CustomerType",
      sellerSku: "SellerSKU",
    },
  },
  { additionalProperties: s.json() },
);
