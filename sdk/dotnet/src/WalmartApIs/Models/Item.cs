using System;
using System.Collections.Generic;
using System.Text.Json;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Catalog information for an item in the specified marketplace.
/// </summary>
public record Item
{
    /// <summary>
    /// Walmart catalog item identifier. Confirm whether this is a 14-digit Walmart Item ID or an alphanumeric Walmart Product ID (WPID).
    /// </summary>
    [JsonPropertyName("walmartItemId")]
    public required string WalmartItemId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Walmart Marketplace identifier associated with the item.
    /// </summary>
    [JsonPropertyName("marketplaceId")]
    public required string MarketplaceId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Product attributes, such as name, brand, and description.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("attributes")]
    public IReadOnlyDictionary<string, JsonElement>? Attributes
    {
        get;
        init => field = value?.ToOrdinalDictionary();
    }

    /// <summary>
    /// Walmart item identifiers and seller SKU identifiers associated with the item.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("identifiers")]
    public ItemIdentifiers? Identifiers { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("images")]
    public IReadOnlyList<ItemImage>? Images { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("productTypes")]
    public IReadOnlyList<ItemProductType>? ProductTypes { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("salesRanks")]
    public IReadOnlyList<SalesRank>? SalesRanks { get; init; }

    /// <summary>
    /// Relationships between this catalog item and related catalog items.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("relationships")]
    public IReadOnlyList<ItemRelationship>? Relationships { get; init; }

    /// <summary>
    /// Number of items in the variant group, when available.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("variantCount")]
    public int? VariantCount { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(Item? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return WalmartItemId.ValueEquals(other.WalmartItemId)
            && MarketplaceId.ValueEquals(other.MarketplaceId)
            && Attributes.ValueEquals(other.Attributes)
            && Identifiers.ValueEquals(other.Identifiers)
            && Images.ValueEquals(other.Images)
            && ProductTypes.ValueEquals(other.ProductTypes)
            && SalesRanks.ValueEquals(other.SalesRanks)
            && Relationships.ValueEquals(other.Relationships)
            && VariantCount.ValueEquals(other.VariantCount)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(WalmartItemId);
        hash.AddValue(MarketplaceId);
        hash.AddValue(Attributes);
        hash.AddValue(Identifiers);
        hash.AddValue(Images);
        hash.AddValue(ProductTypes);
        hash.AddValue(SalesRanks);
        hash.AddValue(Relationships);
        hash.AddValue(VariantCount);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
