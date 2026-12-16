using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Tracking, dimensions, and order lines associated with a package.
/// </summary>
public record ShipPackage
{
    /// <summary>
    /// Optional identifier supplied for the physical package.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("packageId")]
    public string? PackageId { get; init; }

    /// <summary>
    /// Carrier, tracking number, and shipment details.
    /// </summary>
    [JsonPropertyName("trackingInfo")]
    public required TrackingInfo TrackingInfo
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Physical dimensions and weight of a package.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("dimensions")]
    public PackageDimensionsOrders? Dimensions { get; init; }

    /// <summary>
    /// Order lines included in this package. Provide at least one line.
    /// </summary>
    [JsonPropertyName("lines")]
    [MinLength(1)]
    public required IReadOnlyList<ShipPackageLine> Lines
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ShipPackage? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return PackageId.ValueEquals(other.PackageId)
            && TrackingInfo.ValueEquals(other.TrackingInfo)
            && Dimensions.ValueEquals(other.Dimensions)
            && Lines.ValueEquals(other.Lines)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(PackageId);
        hash.AddValue(TrackingInfo);
        hash.AddValue(Dimensions);
        hash.AddValue(Lines);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
