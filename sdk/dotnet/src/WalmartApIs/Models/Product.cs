using System;
using System.Collections.Generic;
using System.Text.Json;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Pricing, offer, identifier, relationship, and sales information for an item.
/// </summary>
public record Product
{
    /// <summary>
    /// Specifies the identifiers used to uniquely identify the item, including the Walmart Marketplace item identifier and seller SKU identifier.
    /// </summary>
    [JsonPropertyName("Identifiers")]
    public required IdentifierTypeProductPricing Identifiers
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Product attributes returned for the item, when available.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("AttributeSets")]
    public IReadOnlyList<IReadOnlyDictionary<string, JsonElement>>? AttributeSets
    {
        get;
        init => field = value?.ToOrdinalDictionaries();
    }

    /// <summary>
    /// Product variation information returned for the item, when applicable.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("Relationships")]
    public IReadOnlyList<IReadOnlyDictionary<string, JsonElement>>? Relationships
    {
        get;
        init => field = value?.ToOrdinalDictionaries();
    }

    /// <summary>
    /// Competitive prices and offer-listing counts for the item.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("CompetitivePricing")]
    public CompetitivePricingType? CompetitivePricing { get; init; }

    /// <summary>
    /// Sales rank information for the item, by category.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("SalesRankings")]
    public IReadOnlyList<SalesRankType>? SalesRankings { get; init; }

    /// <summary>
    /// Offers returned for the item.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("Offers")]
    public IReadOnlyList<OfferTypeProductPricing>? Offers { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(Product? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Identifiers.ValueEquals(other.Identifiers)
            && AttributeSets.ValueEquals(other.AttributeSets)
            && Relationships.ValueEquals(other.Relationships)
            && CompetitivePricing.ValueEquals(other.CompetitivePricing)
            && SalesRankings.ValueEquals(other.SalesRankings)
            && Offers.ValueEquals(other.Offers)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Identifiers);
        hash.AddValue(AttributeSets);
        hash.AddValue(Relationships);
        hash.AddValue(CompetitivePricing);
        hash.AddValue(SalesRankings);
        hash.AddValue(Offers);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
