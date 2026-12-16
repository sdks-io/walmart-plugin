using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Price information used to estimate fees.
/// </summary>
public record PriceToEstimateFees
{
    /// <summary>
    /// Monetary amount and currency.
    /// </summary>
    [JsonPropertyName("ListingPrice")]
    public required MoneyTypeProductFees ListingPrice
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Monetary amount and currency.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("Shipping")]
    public MoneyTypeProductFees? Shipping { get; init; }

    /// <summary>
    /// Walmart Rewards points information used in the fee estimate.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("Points")]
    public PointsProductFees? Points { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
