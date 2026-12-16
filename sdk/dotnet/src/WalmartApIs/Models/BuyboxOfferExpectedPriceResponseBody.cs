using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Buybox offer expected price (BOEP) information returned for one offer.
/// </summary>
public record BuyboxOfferExpectedPriceResponseBody
{
    /// <summary>
    /// Identifies an offer by marketplace, seller, seller SKU, and fulfillment type.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("offerIdentifier")]
    public OfferIdentifier? OfferIdentifier { get; init; }

    /// <summary>
    /// BOEP results returned for the requested offer.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("buyboxOfferExpectedPriceResults")]
    public IReadOnlyList<BuyboxOfferExpectedPriceResult>? BuyboxOfferExpectedPriceResults { get; init; }

    /// <summary>
    /// Error responses returned when a request is unsuccessful.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("errors")]
    public IReadOnlyList<ErrorCatalogItems>? Errors { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(BuyboxOfferExpectedPriceResponseBody? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return OfferIdentifier.ValueEquals(other.OfferIdentifier)
            && BuyboxOfferExpectedPriceResults.ValueEquals(other.BuyboxOfferExpectedPriceResults)
            && Errors.ValueEquals(other.Errors)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(OfferIdentifier);
        hash.AddValue(BuyboxOfferExpectedPriceResults);
        hash.AddValue(Errors);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
