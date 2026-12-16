using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Contains pricing information for bulk purchase discounts.
/// </summary>
public record QuantityDiscountPriceType
{
    /// <summary>
    /// Indicates the quantity at which this price becomes active.
    /// </summary>
    [JsonPropertyName("quantityTier")]
    public required int QuantityTier { get; init; }

    /// <summary>
    /// Indicates the type of quantity discount that applies to the price.
    /// </summary>
    [JsonInclude]
    [JsonPropertyName("quantityDiscountType")]
    public string QuantityDiscountType { get; private init; } = "QUANTITY_DISCOUNT";

    /// <summary>
    /// Currency type and monetary value.
    /// </summary>
    [JsonPropertyName("listingPrice")]
    public required MoneyType ListingPrice
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
