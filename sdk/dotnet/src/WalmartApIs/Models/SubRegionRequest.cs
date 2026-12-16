using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record SubRegionRequest
{
    /// <summary>
    /// Sub-region code. Observed values today: MW, NE, SO, WE.
    /// </summary>
    [JsonPropertyName("subRegionCode")]
    public required string SubRegionCode
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("subRegionName")]
    public string? SubRegionName { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("states")]
    public IReadOnlyList<StateRequest>? States { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(SubRegionRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return SubRegionCode.ValueEquals(other.SubRegionCode)
            && SubRegionName.ValueEquals(other.SubRegionName)
            && States.ValueEquals(other.States)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(SubRegionCode);
        hash.AddValue(SubRegionName);
        hash.AddValue(States);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
