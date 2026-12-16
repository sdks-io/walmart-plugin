using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record StateRequest
{
    [JsonPropertyName("stateCode")]
    public required string StateCode
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("stateName")]
    public string? StateName { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("stateSubregions")]
    public IReadOnlyList<StateSubregionRequest>? StateSubregions { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(StateRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return StateCode.ValueEquals(other.StateCode)
            && StateName.ValueEquals(other.StateName)
            && StateSubregions.ValueEquals(other.StateSubregions)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(StateCode);
        hash.AddValue(StateName);
        hash.AddValue(StateSubregions);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
