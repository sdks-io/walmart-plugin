import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fulfillmentAvailabilityInternalSchema,
  fulfillmentAvailabilitySchema,
  type FulfillmentAvailability,
} from "./fulfillment-availability.js";
import { issueSchema, type Issue } from "./issue.js";
import { itemOfferByMarketplaceSchema, type ItemOfferByMarketplace } from "./item-offer-by-marketplace.js";
import {
  itemSummaryByMarketplaceInternalSchema,
  itemSummaryByMarketplaceSchema,
  type ItemSummaryByMarketplace,
} from "./item-summary-by-marketplace.js";

/** Listing details for a seller SKU. */
export type ItemListingsItems = {
  /** Seller SKU that identifies the listing. */
  sku: string;
  /** Listing summaries for each marketplace. */
  summaries?: ItemSummaryByMarketplace[];
  /** Item attributes for the listing, represented as key-value pairs. */
  attributes?: Record<string, unknown>;
  /** Issues associated with the listing, such as validation errors or warnings. */
  issues?: Issue[];
  /** Listing offers for each marketplace. */
  offers?: ItemOfferByMarketplace[];
  /** Fulfillment availability information for the listing. */
  fulfillmentAvailability?: FulfillmentAvailability[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const itemListingsItemsProperties: s.Shape<ItemListingsItems> = {
  sku: s.string(),
  summaries: s.optional(s.array(s.lazy(() => itemSummaryByMarketplaceInternalSchema))),
  attributes: s.optional(s.record(s.string(), s.unknown())),
  issues: s.optional(s.array(s.lazy(() => issueSchema))),
  offers: s.optional(s.array(s.lazy(() => itemOfferByMarketplaceSchema))),
  fulfillmentAvailability: s.optional(s.array(s.lazy(() => fulfillmentAvailabilityInternalSchema))),
};

export const itemListingsItemsInternalSchema: Schema<ItemListingsItems> = s.object<ItemListingsItems>(
  itemListingsItemsProperties,
  { additionalProperties: s.json() },
);

export const itemListingsItemsSchema: Schema<ItemListingsItems> = s.lazySchema(() =>
  s.object<ItemListingsItems>(
    {
      ...itemListingsItemsProperties,
      summaries: s.optional(s.array(s.lazy(() => itemSummaryByMarketplaceSchema))),
      fulfillmentAvailability: s.optional(s.array(s.lazy(() => fulfillmentAvailabilitySchema))),
    },
    { additionalProperties: s.json() },
  ),
);
