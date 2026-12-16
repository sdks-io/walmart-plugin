using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// The <c>generateTransportationOptions</c> request.
/// </summary>
public record GenerateTransportationOptionsRequest
{
    /// <summary>
    /// The placement option to generate transportation options for.
    /// </summary>
    [JsonPropertyName("placementOptionId")]
    [StringLength(38, MinimumLength = 1)]
    [RegularExpression("^[a-zA-Z0-9-]*$")]
    public required string PlacementOptionId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// List of shipment transportation configurations.
    /// </summary>
    [JsonPropertyName("shipmentTransportationConfigurations")]
    [MinLength(1)]
    public required IReadOnlyList<CommonShipmentTransportationConfiguration> ShipmentTransportationConfigurations
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(GenerateTransportationOptionsRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return PlacementOptionId.ValueEquals(other.PlacementOptionId)
            && ShipmentTransportationConfigurations.ValueEquals(other.ShipmentTransportationConfigurations)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(PlacementOptionId);
        hash.AddValue(ShipmentTransportationConfigurations);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
