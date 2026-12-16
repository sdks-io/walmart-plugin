using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Competitive prices and offer-listing counts for the item.
/// </summary>
public record CompetitivePricingType
{
    /// <summary>
    /// Competitive prices returned for the item.
    /// </summary>
    [JsonPropertyName("CompetitivePrices")]
    public required IReadOnlyList<CompetitivePriceType> CompetitivePrices
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Number of active offer listings for the item, by condition.
    /// </summary>
    [JsonPropertyName("NumberOfOfferListings")]
    public required IReadOnlyList<OfferListingCountType> NumberOfOfferListings
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CompetitivePricingType? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return CompetitivePrices.ValueEquals(other.CompetitivePrices)
            && NumberOfOfferListings.ValueEquals(other.NumberOfOfferListings)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(CompetitivePrices);
        hash.AddValue(NumberOfOfferListings);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
