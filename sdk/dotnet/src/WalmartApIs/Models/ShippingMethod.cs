using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record ShippingMethod
{
    /// <summary>
    /// Ship method. Known values today: VALUE, STANDARD, THREE_DAY, TWO_DAY, ONE_DAY, EXPRESS, FREIGHT.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shipMethod")]
    public string? ShipMethod { get; init; }

    /// <summary>
    /// Status of the ship method. Known values today: ACTIVE.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("status")]
    public string? Status { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("configurations")]
    public IReadOnlyList<ShippingConfiguration>? Configurations { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ShippingMethod? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return ShipMethod.ValueEquals(other.ShipMethod)
            && Status.ValueEquals(other.Status)
            && Configurations.ValueEquals(other.Configurations)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(ShipMethod);
        hash.AddValue(Status);
        hash.AddValue(Configurations);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
