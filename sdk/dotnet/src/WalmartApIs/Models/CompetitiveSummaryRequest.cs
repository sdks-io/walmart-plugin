using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Competitive summary request for a single Walmart item. Does not carry a marketplaceId -- the marketplace is resolved from the gateway-derived tenant context (x-o-tenant), same as every other pricing endpoint. See PricingValidation#currentMarketplaceId.
/// </summary>
public record CompetitiveSummaryRequest
{
    /// <summary>
    /// Walmart Item ID that identifies the item.
    /// </summary>
    [JsonPropertyName("walmartItemId")]
    public required string WalmartItemId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Competitive pricing data to include for the item.
    /// </summary>
    [JsonPropertyName("includedData")]
    public required IReadOnlyList<IncludedDatumProductPricing> IncludedData
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CompetitiveSummaryRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return WalmartItemId.ValueEquals(other.WalmartItemId)
            && IncludedData.ValueEquals(other.IncludedData)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(WalmartItemId);
        hash.AddValue(IncludedData);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
