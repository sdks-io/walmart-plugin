using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Common request parameters for <c>ItemOffersRequest</c> and <c>ListingOffersRequest</c>. Does not carry a MarketplaceId -- the marketplace is resolved from the gateway-derived tenant context (x-o-tenant), same as every other pricing endpoint. See PricingValidation#currentMarketplaceId.
/// </summary>
public record BatchOffersRequestParams
{
    /// <summary>
    /// Indicates the item condition. Possible values are <c>New</c>, <c>Restored</c>, and <c>Pre-Owned</c>.
    /// </summary>
    [JsonPropertyName("ItemCondition")]
    public required ConditionTypeProductPricing ItemCondition
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Indicates whether to request <c>Consumer</c> or <c>Business</c> offers. The default is <c>Consumer</c>.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("CustomerType")]
    public CustomerType? CustomerType { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
