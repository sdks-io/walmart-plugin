import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Buybox offer expected price (BOEP) request for a specific seller SKU. Does not carry a
 * marketplaceId -- the marketplace is resolved from the gateway-derived tenant context
 * (x-o-tenant), same as every other pricing endpoint. See PricingValidation#currentMarketplaceId.
 */
export type BuyboxOfferExpectedPriceRequest = {
  /** Seller stock keeping unit (SKU) that identifies the item. */
  sku: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const buyboxOfferExpectedPriceRequestSchema: Schema<BuyboxOfferExpectedPriceRequest> =
  s.object<BuyboxOfferExpectedPriceRequest>(
    {
      sku: s.string(),
    },
    { additionalProperties: s.json() },
  );
