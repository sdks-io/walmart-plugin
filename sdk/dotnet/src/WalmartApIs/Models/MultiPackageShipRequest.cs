using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Packages and their associated order lines for a shipment.
/// </summary>
public record MultiPackageShipRequest
{
    /// <summary>
    /// Packages included in the multi-package shipment. Provide at least one package.
    /// </summary>
    [JsonPropertyName("packages")]
    [MinLength(1)]
    public required IReadOnlyList<ShipPackage> Packages
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(MultiPackageShipRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Packages.ValueEquals(other.Packages)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Packages);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
