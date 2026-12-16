using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Pricing, fulfillment, condition, and seller SKU information for an offer.
/// </summary>
public record OfferTypeProductPricing
{
    /// <summary>
    /// Indicates whether the offer is business-to-consumer (<c>B2C</c>) or business-to-business (<c>B2B</c>).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("offerType")]
    public OfferCustomerType? OfferType { get; init; }

    /// <summary>
    /// Price information for an offer. <c>LandedPrice</c> is the sum of <c>ListingPrice</c> and <c>Shipping</c>.
    /// </summary>
    [JsonPropertyName("BuyingPrice")]
    public required PriceType BuyingPrice
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Currency type and monetary value.
    /// </summary>
    [JsonPropertyName("RegularPrice")]
    public required MoneyType RegularPrice
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Currency type and monetary value.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("businessPrice")]
    public MoneyType? BusinessPrice { get; init; }

    /// <summary>
    /// Item pricing information when buying in bulk.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("quantityDiscountPrices")]
    public IReadOnlyList<QuantityDiscountPriceType>? QuantityDiscountPrices { get; init; }

    /// <summary>
    /// Fulfillment channel for the offer listing. Possible values are <c>WFS</c> and <c>SELLER</c>.
    /// </summary>
    [JsonPropertyName("FulfillmentChannel")]
    public required FulfillmentChannel FulfillmentChannel
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Item condition for the offer listing. Possible values are <c>New</c>, <c>Restored</c>, and <c>Pre-Owned</c>.
    /// </summary>
    [JsonPropertyName("ItemCondition")]
    public required string ItemCondition
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Item subcondition for the offer listing.
    /// </summary>
    [JsonPropertyName("ItemSubCondition")]
    public required string ItemSubCondition
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Seller stock keeping unit (SKU) that identifies the item.
    /// </summary>
    [JsonPropertyName("SellerSKU")]
    public required string SellerSku
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(OfferTypeProductPricing? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return OfferType.ValueEquals(other.OfferType)
            && BuyingPrice.ValueEquals(other.BuyingPrice)
            && RegularPrice.ValueEquals(other.RegularPrice)
            && BusinessPrice.ValueEquals(other.BusinessPrice)
            && QuantityDiscountPrices.ValueEquals(other.QuantityDiscountPrices)
            && FulfillmentChannel.ValueEquals(other.FulfillmentChannel)
            && ItemCondition.ValueEquals(other.ItemCondition)
            && ItemSubCondition.ValueEquals(other.ItemSubCondition)
            && SellerSku.ValueEquals(other.SellerSku)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(OfferType);
        hash.AddValue(BuyingPrice);
        hash.AddValue(RegularPrice);
        hash.AddValue(BusinessPrice);
        hash.AddValue(QuantityDiscountPrices);
        hash.AddValue(FulfillmentChannel);
        hash.AddValue(ItemCondition);
        hash.AddValue(ItemSubCondition);
        hash.AddValue(SellerSku);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
