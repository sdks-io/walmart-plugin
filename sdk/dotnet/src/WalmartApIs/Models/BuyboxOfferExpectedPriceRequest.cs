using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Buybox offer expected price (BOEP) request for a specific seller SKU. Does not carry a marketplaceId -- the marketplace is resolved from the gateway-derived tenant context (x-o-tenant), same as every other pricing endpoint. See PricingValidation#currentMarketplaceId.
/// </summary>
public record BuyboxOfferExpectedPriceRequest
{
    /// <summary>
    /// Seller stock keeping unit (SKU) that identifies the item.
    /// </summary>
    [JsonPropertyName("sku")]
    public required string Sku
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
