import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conditionTypeProductPricingSchema,
  type ConditionTypeProductPricing,
} from "./condition-type-product-pricing.js";
import { customerTypeSchema, type CustomerType } from "./customer-type.js";

/**
 * Common request parameters for `ItemOffersRequest` and `ListingOffersRequest`. Does not carry a
 * MarketplaceId -- the marketplace is resolved from the gateway-derived tenant context
 * (x-o-tenant), same as every other pricing endpoint. See PricingValidation#currentMarketplaceId.
 */
export type BatchOffersRequestParams = {
  /** Indicates the item condition. Possible values are `New`, `Restored`, and `Pre-Owned`. */
  itemCondition: ConditionTypeProductPricing;
  /** Indicates whether to request `Consumer` or `Business` offers. The default is `Consumer`. */
  customerType?: CustomerType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchOffersRequestParamsSchema: Schema<BatchOffersRequestParams> =
  s.object<BatchOffersRequestParams>(
    {
      itemCondition: conditionTypeProductPricingSchema,
      customerType: s.optional(s.lazy(() => customerTypeSchema)),
      _keysMap: {
        itemCondition: "ItemCondition",
        customerType: "CustomerType",
      },
    },
    { additionalProperties: s.json() },
  );
