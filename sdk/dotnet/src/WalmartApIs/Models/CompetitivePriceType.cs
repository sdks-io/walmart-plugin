using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Competitive price information for an offer.
/// </summary>
public record CompetitivePriceType
{
    /// <summary>
    /// Pricing model identifier for the competitive price. Supported values are <c>BUYBOX</c> for the requester's buy-box price and <c>COMPETITIVE</c> for the lowest competitor price.
    /// </summary>
    [JsonPropertyName("CompetitivePriceId")]
    public required string CompetitivePriceId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Price information for an offer. <c>LandedPrice</c> is the sum of <c>ListingPrice</c> and <c>Shipping</c>.
    /// </summary>
    [JsonPropertyName("Price")]
    public required PriceType Price
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Indicates the item condition. Possible values are <c>New</c>, <c>Restored</c>, and <c>Pre-Owned</c>.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("condition")]
    public string? Condition { get; init; }

    /// <summary>
    /// Indicates the subcondition of the item.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("subcondition")]
    public string? Subcondition { get; init; }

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
    /// Name of the seller associated with the offer.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("sellerName")]
    public string? SellerName { get; init; }

    /// <summary>
    /// Indicates whether the pricing information is for an offer listing that belongs to the requester.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("belongsToRequester")]
    public bool? BelongsToRequester { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
