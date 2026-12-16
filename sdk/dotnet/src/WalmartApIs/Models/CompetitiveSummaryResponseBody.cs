using System;
using System.Collections.Generic;
using System.Text.Json;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Competitive summary information returned for a Walmart item.
/// </summary>
public record CompetitiveSummaryResponseBody
{
    /// <summary>
    /// Walmart Item ID that identifies the item.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("walmartItemId")]
    public string? WalmartItemId { get; init; }

    /// <summary>
    /// Walmart Marketplace identifier associated with the item.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("marketplaceId")]
    public string? MarketplaceId { get; init; }

    /// <summary>
    /// Featured buying options returned for the item.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("featuredBuyingOptions")]
    public IReadOnlyList<IReadOnlyDictionary<string, JsonElement>>? FeaturedBuyingOptions
    {
        get;
        init => field = value?.ToOrdinalDictionaries();
    }

    /// <summary>
    /// Lowest-priced offers returned for the item, grouped by condition.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("lowestPricedOffers")]
    public IReadOnlyList<IReadOnlyDictionary<string, JsonElement>>? LowestPricedOffers
    {
        get;
        init => field = value?.ToOrdinalDictionaries();
    }

    /// <summary>
    /// Reference prices returned for the item.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("referencePrices")]
    public IReadOnlyList<IReadOnlyDictionary<string, JsonElement>>? ReferencePrices
    {
        get;
        init => field = value?.ToOrdinalDictionaries();
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CompetitiveSummaryResponseBody? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return WalmartItemId.ValueEquals(other.WalmartItemId)
            && MarketplaceId.ValueEquals(other.MarketplaceId)
            && FeaturedBuyingOptions.ValueEquals(other.FeaturedBuyingOptions)
            && LowestPricedOffers.ValueEquals(other.LowestPricedOffers)
            && ReferencePrices.ValueEquals(other.ReferencePrices)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(WalmartItemId);
        hash.AddValue(MarketplaceId);
        hash.AddValue(FeaturedBuyingOptions);
        hash.AddValue(LowestPricedOffers);
        hash.AddValue(ReferencePrices);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
