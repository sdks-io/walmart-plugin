import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { competitivePricingTypeSchema, type CompetitivePricingType } from "./competitive-pricing-type.js";
import {
  identifierTypeProductPricingSchema,
  type IdentifierTypeProductPricing,
} from "./identifier-type-product-pricing.js";
import { offerTypeProductPricingSchema, type OfferTypeProductPricing } from "./offer-type-product-pricing.js";
import { salesRankTypeSchema, type SalesRankType } from "./sales-rank-type.js";

/** Pricing, offer, identifier, relationship, and sales information for an item. */
export type Product = {
  /**
   * Specifies the identifiers used to uniquely identify the item, including the Walmart Marketplace
   * item identifier and seller SKU identifier.
   */
  identifiers: IdentifierTypeProductPricing;
  /** Product attributes returned for the item, when available. */
  attributeSets?: Record<string, unknown>[];
  /** Product variation information returned for the item, when applicable. */
  relationships?: Record<string, unknown>[];
  /** Competitive prices and offer-listing counts for the item. */
  competitivePricing?: CompetitivePricingType;
  /** Sales rank information for the item, by category. */
  salesRankings?: SalesRankType[];
  /** Offers returned for the item. */
  offers?: OfferTypeProductPricing[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productSchema: Schema<Product> = s.object<Product>(
  {
    identifiers: identifierTypeProductPricingSchema,
    attributeSets: s.optional(s.array(s.record(s.string(), s.unknown()))),
    relationships: s.optional(s.array(s.record(s.string(), s.unknown()))),
    competitivePricing: s.optional(s.lazy(() => competitivePricingTypeSchema)),
    salesRankings: s.optional(s.array(s.lazy(() => salesRankTypeSchema))),
    offers: s.optional(s.array(s.lazy(() => offerTypeProductPricingSchema))),
    _keysMap: {
      identifiers: "Identifiers",
      attributeSets: "AttributeSets",
      relationships: "Relationships",
      competitivePricing: "CompetitivePricing",
      salesRankings: "SalesRankings",
      offers: "Offers",
    },
  },
  { additionalProperties: s.json() },
);
