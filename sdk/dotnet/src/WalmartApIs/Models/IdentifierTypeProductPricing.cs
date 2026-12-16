using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Specifies the identifiers used to uniquely identify the item, including the Walmart Marketplace item identifier and seller SKU identifier.
/// </summary>
public record IdentifierTypeProductPricing
{
    /// <summary>
    /// Walmart Marketplace and Walmart Item ID that identify the item.
    /// </summary>
    [JsonPropertyName("MarketplaceItem")]
    public required WalmartItemIdentifier MarketplaceItem
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Walmart Marketplace, seller, and seller SKU identifiers for the item.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("SKUIdentifier")]
    public SellerSkuIdentifier? SkuIdentifier { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
