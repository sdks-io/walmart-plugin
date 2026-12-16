using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Contains input information to update SPD tracking information.
/// </summary>
public record CommonSpdTrackingDetailInput
{
    /// <summary>
    /// List of Small Parcel Delivery (SPD) tracking items input.
    /// </summary>
    [JsonPropertyName("spdTrackingItems")]
    public required IReadOnlyList<CommonSpdTrackingItemInput> SpdTrackingItems
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CommonSpdTrackingDetailInput? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return SpdTrackingItems.ValueEquals(other.SpdTrackingItems)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(SpdTrackingItems);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
