using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record RegionRequest
{
    /// <summary>
    /// Region code. Observed values include <c>C</c> (48 State), <c>H</c> (AK and HI) and state-level codes such as <c>PA1</c> or <c>TX10</c>.
    /// </summary>
    [JsonPropertyName("regionCode")]
    public required string RegionCode
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("regionName")]
    public string? RegionName { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("subRegions")]
    public IReadOnlyList<SubRegionRequest>? SubRegions { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(RegionRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return RegionCode.ValueEquals(other.RegionCode)
            && RegionName.ValueEquals(other.RegionName)
            && SubRegions.ValueEquals(other.SubRegions)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(RegionCode);
        hash.AddValue(RegionName);
        hash.AddValue(SubRegions);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
