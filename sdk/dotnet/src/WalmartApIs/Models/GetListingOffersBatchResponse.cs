using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Response containing the results returned by the <c>getListingOffersBatch</c> operation.
/// </summary>
public record GetListingOffersBatchResponse
{
    /// <summary>
    /// List of responses returned for the batched <c>getListingOffers</c> requests. Contains 1–20 responses.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("responses")]
    [MinLength(1)]
    [MaxLength(20)]
    public IReadOnlyList<ListingOffersResponse>? Responses { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(GetListingOffersBatchResponse? other)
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
