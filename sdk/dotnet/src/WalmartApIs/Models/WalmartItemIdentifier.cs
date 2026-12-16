using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Walmart Marketplace and Walmart Item ID that identify the item.
/// </summary>
public record WalmartItemIdentifier
{
    /// <summary>
    /// Walmart Marketplace identifier associated with the item.
    /// </summary>
    [JsonPropertyName("MarketplaceId")]
    public required string MarketplaceId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Walmart Item ID that identifies the item.
    /// </summary>
    [JsonPropertyName("walmartItemId")]
    public required string WalmartItemId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
