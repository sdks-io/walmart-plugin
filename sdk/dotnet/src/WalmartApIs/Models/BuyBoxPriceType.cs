using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Buy Box price information for an item condition and applicable offer type.
/// </summary>
public record BuyBoxPriceType
{
    /// <summary>
    /// Indicates the item condition. Examples include New, Restored, and Pre-Owned.
    /// </summary>
    [JsonPropertyName("condition")]
    public required string Condition
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Indicates whether the offer is business-to-consumer (<c>B2C</c>) or business-to-business (<c>B2B</c>).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("offerType")]
    public OfferCustomerType? OfferType { get; init; }

    /// <summary>
    /// Indicates the quantity at which this price becomes active.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("quantityTier")]
    public int? QuantityTier { get; init; }

    /// <summary>
    /// Currency type and monetary value.
    /// </summary>
    [JsonPropertyName("LandedPrice")]
    public required MoneyType LandedPrice
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Currency type and monetary value.
    /// </summary>
    [JsonPropertyName("ListingPrice")]
    public required MoneyType ListingPrice
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Currency type and monetary value.
    /// </summary>
    [JsonPropertyName("Shipping")]
    public required MoneyType Shipping
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Name of the seller associated with the offer.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("sellerName")]
    public string? SellerName { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
