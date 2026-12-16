using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// The <c>setPrepDetails</c> request.
/// </summary>
public record SetPrepDetailsRequest
{
    /// <summary>
    /// The Walmart Marketplace ID. For a list of possible values, refer to <see href="https://developer-docs.walmart.com/seller-api/docs/marketplace-ids">Marketplace IDs</see>.
    /// </summary>
    [JsonPropertyName("marketplaceId")]
    [StringLength(20, MinimumLength = 1)]
    public required string MarketplaceId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// A list of MSKUs and related prep details.
    /// </summary>
    [JsonPropertyName("mskuPrepDetails")]
    [MinLength(1)]
    [MaxLength(100)]
    public required IReadOnlyList<CommonMskuPrepDetailInput> MskuPrepDetails
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(SetPrepDetailsRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return MarketplaceId.ValueEquals(other.MarketplaceId)
            && MskuPrepDetails.ValueEquals(other.MskuPrepDetails)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(MarketplaceId);
        hash.AddValue(MskuPrepDetails);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
