using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record ShippingMethodRequest
{
    /// <summary>
    /// Ship method. Known values today: VALUE, STANDARD, THREE_DAY, TWO_DAY, ONE_DAY, EXPRESS, FREIGHT.
    /// </summary>
    [JsonPropertyName("shipMethod")]
    public required string ShipMethod
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Status of the ship method. Known values today: ACTIVE.
    /// </summary>
    [JsonPropertyName("status")]
    public required string Status
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Per-region configurations for this ship method.
    /// </summary>
    [JsonPropertyName("configurations")]
    public required IReadOnlyList<ShippingConfigurationRequest> Configurations
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ShippingMethodRequest? other)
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
