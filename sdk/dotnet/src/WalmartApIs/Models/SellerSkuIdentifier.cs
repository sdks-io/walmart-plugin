using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Walmart Marketplace, seller, and seller SKU identifiers for the item.
/// </summary>
public record SellerSkuIdentifier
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
    /// Seller identifier associated with the item.
    /// </summary>
    [JsonPropertyName("SellerId")]
    public required string SellerId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Seller stock keeping unit (SKU) that identifies the item.
    /// </summary>
    [JsonPropertyName("SellerSKU")]
    public required string SellerSku
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
