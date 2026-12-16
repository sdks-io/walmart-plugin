using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Response schema for the <c>getBuyboxOfferExpectedPriceBatch</c> operation.
/// </summary>
public record GetBuyboxOfferExpectedPriceBatchResponse
{
    /// <summary>
    /// Buybox offer expected price (BOEP) responses returned for the batch.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("responses")]
    public IReadOnlyList<BuyboxOfferExpectedPriceResponse>? Responses { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(GetBuyboxOfferExpectedPriceBatchResponse? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Responses.ValueEquals(other.Responses)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Responses);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
