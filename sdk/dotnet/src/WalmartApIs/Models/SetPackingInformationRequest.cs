using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// The <c>setPackingInformation</c> request.
/// </summary>
public record SetPackingInformationRequest
{
    /// <summary>
    /// List of packing information for the inbound plan.
    /// </summary>
    [JsonPropertyName("packageGroupings")]
    [MinLength(1)]
    public required IReadOnlyList<CommonPackageGroupingInput> PackageGroupings
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(SetPackingInformationRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return PackageGroupings.ValueEquals(other.PackageGroupings)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(PackageGroupings);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
