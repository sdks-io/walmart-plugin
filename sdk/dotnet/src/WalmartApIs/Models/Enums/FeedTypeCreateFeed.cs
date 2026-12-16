using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

[JsonConverter(typeof(StringEnumConverter<FeedTypeCreateFeed>))]
public sealed class FeedTypeCreateFeed : OpenStringEnum<FeedTypeCreateFeed>
{
    private FeedTypeCreateFeed(string value) : base(value)
    {
    }

    public static readonly FeedTypeCreateFeed ListingsFeed = new("LISTINGS_FEED");

    public static readonly FeedTypeCreateFeed ItemSetup = new("ITEM_SETUP");

    public static readonly FeedTypeCreateFeed InventoryFeed = new("INVENTORY_FEED");

    public static readonly FeedTypeCreateFeed PricingFeed = new("PRICING_FEED");

    public static readonly FeedTypeCreateFeed PricePromo = new("PRICE_PROMO");

    public static readonly FeedTypeCreateFeed ItemSetupFeed = new("ITEM_SETUP_FEED");

    public static readonly FeedTypeCreateFeed ItemMaintenance = new("ITEM_MAINTENANCE");

    public static readonly FeedTypeCreateFeed ItemSetupIntl = new("ITEM_SETUP_INTL");

    public static readonly FeedTypeCreateFeed ItemMatch = new("ITEM_MATCH");

    public static readonly FeedTypeCreateFeed WfsItemSetup = new("WFS_ITEM_SETUP");

    public static readonly FeedTypeCreateFeed WfsItemMaintenance = new("WFS_ITEM_MAINTENANCE");

    public static readonly FeedTypeCreateFeed WfsItemMatch = new("WFS_ITEM_MATCH");

    public static readonly FeedTypeCreateFeed OmniWfsSetup = new("OMNI_WFS_SETUP");

    public static readonly FeedTypeCreateFeed OmniWfsConvert = new("OMNI_WFS_CONVERT");

    public static readonly FeedTypeCreateFeed SkuTemplateMap = new("SKU_TEMPLATE_MAP");

    public static readonly FeedTypeCreateFeed RichMedia = new("RICH_MEDIA");

    public static readonly FeedTypeCreateFeed LagTime = new("LAG_TIME");

    public static readonly FeedTypeCreateFeed OrderAcknowledgementFeed = new("ORDER_ACKNOWLEDGEMENT_FEED");

    public static readonly FeedTypeCreateFeed OrderFulfillmentFeed = new("ORDER_FULFILLMENT_FEED");

    public static readonly FeedTypeCreateFeed OrderCancellationFeed = new("ORDER_CANCELLATION_FEED");

    public static readonly FeedTypeCreateFeed RetireItemFeed = new("RETIRE_ITEM_FEED");

    public TResult Match<TResult>(Func<TResult> onListingsFeed,
        Func<TResult> onItemSetup,
        Func<TResult> onInventoryFeed,
        Func<TResult> onPricingFeed,
        Func<TResult> onPricePromo,
        Func<TResult> onItemSetupFeed,
        Func<TResult> onItemMaintenance,
        Func<TResult> onItemSetupIntl,
        Func<TResult> onItemMatch,
        Func<TResult> onWfsItemSetup,
        Func<TResult> onWfsItemMaintenance,
        Func<TResult> onWfsItemMatch,
        Func<TResult> onOmniWfsSetup,
        Func<TResult> onOmniWfsConvert,
        Func<TResult> onSkuTemplateMap,
        Func<TResult> onRichMedia,
        Func<TResult> onLagTime,
        Func<TResult> onOrderAcknowledgementFeed,
        Func<TResult> onOrderFulfillmentFeed,
        Func<TResult> onOrderCancellationFeed,
        Func<TResult> onRetireItemFeed,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == ListingsFeed => onListingsFeed(),
            _ when this == ItemSetup => onItemSetup(),
            _ when this == InventoryFeed => onInventoryFeed(),
            _ when this == PricingFeed => onPricingFeed(),
            _ when this == PricePromo => onPricePromo(),
            _ when this == ItemSetupFeed => onItemSetupFeed(),
            _ when this == ItemMaintenance => onItemMaintenance(),
            _ when this == ItemSetupIntl => onItemSetupIntl(),
            _ when this == ItemMatch => onItemMatch(),
            _ when this == WfsItemSetup => onWfsItemSetup(),
            _ when this == WfsItemMaintenance => onWfsItemMaintenance(),
            _ when this == WfsItemMatch => onWfsItemMatch(),
            _ when this == OmniWfsSetup => onOmniWfsSetup(),
            _ when this == OmniWfsConvert => onOmniWfsConvert(),
            _ when this == SkuTemplateMap => onSkuTemplateMap(),
            _ when this == RichMedia => onRichMedia(),
            _ when this == LagTime => onLagTime(),
            _ when this == OrderAcknowledgementFeed => onOrderAcknowledgementFeed(),
            _ when this == OrderFulfillmentFeed => onOrderFulfillmentFeed(),
            _ when this == OrderCancellationFeed => onOrderCancellationFeed(),
            _ when this == RetireItemFeed => onRetireItemFeed(),
            _ => otherwise(Value)
        };

    public void Match(Action onListingsFeed,
        Action onItemSetup,
        Action onInventoryFeed,
        Action onPricingFeed,
        Action onPricePromo,
        Action onItemSetupFeed,
        Action onItemMaintenance,
        Action onItemSetupIntl,
        Action onItemMatch,
        Action onWfsItemSetup,
        Action onWfsItemMaintenance,
        Action onWfsItemMatch,
        Action onOmniWfsSetup,
        Action onOmniWfsConvert,
        Action onSkuTemplateMap,
        Action onRichMedia,
        Action onLagTime,
        Action onOrderAcknowledgementFeed,
        Action onOrderFulfillmentFeed,
        Action onOrderCancellationFeed,
        Action onRetireItemFeed,
        Action<string> otherwise)
    {
        if (this == ListingsFeed) onListingsFeed();
        else if (this == ItemSetup) onItemSetup();
        else if (this == InventoryFeed) onInventoryFeed();
        else if (this == PricingFeed) onPricingFeed();
        else if (this == PricePromo) onPricePromo();
        else if (this == ItemSetupFeed) onItemSetupFeed();
        else if (this == ItemMaintenance) onItemMaintenance();
        else if (this == ItemSetupIntl) onItemSetupIntl();
        else if (this == ItemMatch) onItemMatch();
        else if (this == WfsItemSetup) onWfsItemSetup();
        else if (this == WfsItemMaintenance) onWfsItemMaintenance();
        else if (this == WfsItemMatch) onWfsItemMatch();
        else if (this == OmniWfsSetup) onOmniWfsSetup();
        else if (this == OmniWfsConvert) onOmniWfsConvert();
        else if (this == SkuTemplateMap) onSkuTemplateMap();
        else if (this == RichMedia) onRichMedia();
        else if (this == LagTime) onLagTime();
        else if (this == OrderAcknowledgementFeed) onOrderAcknowledgementFeed();
        else if (this == OrderFulfillmentFeed) onOrderFulfillmentFeed();
        else if (this == OrderCancellationFeed) onOrderCancellationFeed();
        else if (this == RetireItemFeed) onRetireItemFeed();
        else otherwise(Value);
    }
}
