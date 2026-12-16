using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// The <c>listPrepDetails</c> response.
/// </summary>
public record ListPrepDetailsResponse
{
    /// <summary>
    /// A list of MSKUs and related prep details.
    /// </summary>
    [JsonPropertyName("mskuPrepDetails")]
    public required IReadOnlyList<CommonMskuPrepDetail> MskuPrepDetails
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ListPrepDetailsResponse? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return MskuPrepDetails.ValueEquals(other.MskuPrepDetails)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(MskuPrepDetails);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
