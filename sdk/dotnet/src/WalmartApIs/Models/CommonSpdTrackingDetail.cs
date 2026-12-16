using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Contains information related to Small Parcel Delivery (SPD) shipment tracking.
/// </summary>
public record CommonSpdTrackingDetail
{
    /// <summary>
    /// List of Small Parcel Delivery (SPD) tracking items.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("spdTrackingItems")]
    public IReadOnlyList<CommonSpdTrackingItem>? SpdTrackingItems { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CommonSpdTrackingDetail? other)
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
