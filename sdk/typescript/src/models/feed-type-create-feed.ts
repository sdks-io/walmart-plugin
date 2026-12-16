import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FeedTypeCreateFeed = {
  ListingsFeed: "LISTINGS_FEED",
  ItemSetup: "ITEM_SETUP",
  InventoryFeed: "INVENTORY_FEED",
  PricingFeed: "PRICING_FEED",
  PricePromo: "PRICE_PROMO",
  ItemSetupFeed: "ITEM_SETUP_FEED",
  ItemMaintenance: "ITEM_MAINTENANCE",
  ItemSetupIntl: "ITEM_SETUP_INTL",
  ItemMatch: "ITEM_MATCH",
  WfsItemSetup: "WFS_ITEM_SETUP",
  WfsItemMaintenance: "WFS_ITEM_MAINTENANCE",
  WfsItemMatch: "WFS_ITEM_MATCH",
  OmniWfsSetup: "OMNI_WFS_SETUP",
  OmniWfsConvert: "OMNI_WFS_CONVERT",
  SkuTemplateMap: "SKU_TEMPLATE_MAP",
  RichMedia: "RICH_MEDIA",
  LagTime: "LAG_TIME",
  OrderAcknowledgementFeed: "ORDER_ACKNOWLEDGEMENT_FEED",
  OrderFulfillmentFeed: "ORDER_FULFILLMENT_FEED",
  OrderCancellationFeed: "ORDER_CANCELLATION_FEED",
  RetireItemFeed: "RETIRE_ITEM_FEED",
} as const;
export type FeedTypeCreateFeed = (typeof FeedTypeCreateFeed)[keyof typeof FeedTypeCreateFeed] | (string & {});

export const feedTypeCreateFeedSchema: EnumSchema<FeedTypeCreateFeed> =
  s.enumOf<FeedTypeCreateFeed>(FeedTypeCreateFeed);
