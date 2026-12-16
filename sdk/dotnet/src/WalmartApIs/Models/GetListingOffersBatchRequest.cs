using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Request containing listing-offer requests for the <c>getListingOffersBatch</c> operation.
/// </summary>
public record GetListingOffersBatchRequest
{
    /// <summary>
    /// List of <c>getListingOffers</c> requests to process in a batch. Contains 1–20 requests.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("requests")]
    [MinLength(1)]
    [MaxLength(20)]
    public IReadOnlyList<ListingOffersRequest>? Requests { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(GetListingOffersBatchRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Requests.ValueEquals(other.Requests)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Requests);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
