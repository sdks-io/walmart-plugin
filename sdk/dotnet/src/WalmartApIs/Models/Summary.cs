using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Price and offer summary for the item, including <c>LowestPrices</c>, <c>BuyBoxPrices</c>, and <c>NumberOfOffers</c>.
/// </summary>
public record Summary
{
    /// <summary>
    /// Total number of unique offers represented in <c>NumberOfOffers</c>.
    /// </summary>
    [JsonPropertyName("TotalOfferCount")]
    public required int TotalOfferCount { get; init; }

    /// <summary>
    /// Total number of offers, grouped by condition and fulfillment channel.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("NumberOfOffers")]
    public IReadOnlyList<OfferCountType>? NumberOfOffers { get; init; }

    /// <summary>
    /// Lowest prices returned for the item.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("LowestPrices")]
    public IReadOnlyList<LowestPriceType>? LowestPrices { get; init; }

    /// <summary>
    /// Buy Box prices returned for the item.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("BuyBoxPrices")]
    public IReadOnlyList<BuyBoxPriceType>? BuyBoxPrices { get; init; }

    /// <summary>
    /// Currency type and monetary value.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("ListPrice")]
    public MoneyType? ListPrice { get; init; }

    /// <summary>
    /// Currency type and monetary value.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("CompetitivePriceThreshold")]
    public MoneyType? CompetitivePriceThreshold { get; init; }

    /// <summary>
    /// Currency type and monetary value.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("SuggestedLowerPricePlusShipping")]
    public MoneyType? SuggestedLowerPricePlusShipping { get; init; }

    /// <summary>
    /// Sales rank information for the item, by category.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("SalesRankings")]
    public IReadOnlyList<SalesRankType>? SalesRankings { get; init; }

    /// <summary>
    /// Total number of offers eligible for the Buy Box, grouped by condition and fulfillment channel.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("BuyBoxEligibleOffers")]
    public IReadOnlyList<OfferCountType>? BuyBoxEligibleOffers { get; init; }

    /// <summary>
    /// Timestamp when offers will be available for processing if <c>status</c> is <c>ActiveButTooSoonForProcessing</c>.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("OffersAvailableTime")]
    public DateTimeOffset? OffersAvailableTime { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(Summary? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return TotalOfferCount.ValueEquals(other.TotalOfferCount)
            && NumberOfOffers.ValueEquals(other.NumberOfOffers)
            && LowestPrices.ValueEquals(other.LowestPrices)
            && BuyBoxPrices.ValueEquals(other.BuyBoxPrices)
            && ListPrice.ValueEquals(other.ListPrice)
            && CompetitivePriceThreshold.ValueEquals(other.CompetitivePriceThreshold)
            && SuggestedLowerPricePlusShipping.ValueEquals(other.SuggestedLowerPricePlusShipping)
            && SalesRankings.ValueEquals(other.SalesRankings)
            && BuyBoxEligibleOffers.ValueEquals(other.BuyBoxEligibleOffers)
            && OffersAvailableTime.ValueEquals(other.OffersAvailableTime)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(TotalOfferCount);
        hash.AddValue(NumberOfOffers);
        hash.AddValue(LowestPrices);
        hash.AddValue(BuyBoxPrices);
        hash.AddValue(ListPrice);
        hash.AddValue(CompetitivePriceThreshold);
        hash.AddValue(SuggestedLowerPricePlusShipping);
        hash.AddValue(SalesRankings);
        hash.AddValue(BuyBoxEligibleOffers);
        hash.AddValue(OffersAvailableTime);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
