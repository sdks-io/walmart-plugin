using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Number of offer listings for an item condition.
/// </summary>
public record OfferListingCountType
{
    /// <summary>
    /// Number of offer listings for the specified item condition.
    /// </summary>
    [JsonPropertyName("Count")]
    public required int Count { get; init; }

    /// <summary>
    /// Item condition associated with the offer count.
    /// </summary>
    [JsonPropertyName("condition")]
    public required string Condition
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
