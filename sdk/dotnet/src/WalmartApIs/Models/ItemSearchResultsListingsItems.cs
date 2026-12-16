using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Listings items that match the search criteria.
/// </summary>
public record ItemSearchResultsListingsItems
{
    /// <summary>
    /// Total number of listings items that match the search criteria.
    /// </summary>
    [JsonPropertyName("numberOfResults")]
    public required int NumberOfResults { get; init; }

    /// <summary>
    /// Pagination information for the search results.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("pagination")]
    public PaginationListingsItems? Pagination { get; init; }

    /// <summary>
    /// Listings items that match the search criteria.
    /// </summary>
    [JsonPropertyName("items")]
    public required IReadOnlyList<ItemListingsItems> Items
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ItemSearchResultsListingsItems? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return NumberOfResults.ValueEquals(other.NumberOfResults)
            && Pagination.ValueEquals(other.Pagination)
            && Items.ValueEquals(other.Items)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(NumberOfResults);
        hash.AddValue(Pagination);
        hash.AddValue(Items);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
