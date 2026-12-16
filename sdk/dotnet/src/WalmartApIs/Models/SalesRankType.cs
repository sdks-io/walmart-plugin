using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Sales rank information for the item within a specific category.
/// </summary>
public record SalesRankType
{
    /// <summary>
    /// Identifies the item category used to determine the sales rank.
    /// </summary>
    [JsonPropertyName("ProductCategoryId")]
    public required string ProductCategoryId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Sales rank of the item within the specified category.
    /// </summary>
    [JsonPropertyName("Rank")]
    public required int Rank { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
