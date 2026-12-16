using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// The possible shipping modes for the packing option for a given shipping solution.
/// </summary>
public record CommonShippingRequirements
{
    /// <summary>
    /// Available shipment modes for this shipping program.
    /// </summary>
    [JsonPropertyName("modes")]
    public required IReadOnlyList<string> Modes
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Shipping program for the option. Can be: <c>WALMART_PREFERRED_CARRIER</c>, <c>USE_YOUR_OWN_CARRIER</c>.
    /// </summary>
    [JsonPropertyName("solution")]
    [StringLength(1024, MinimumLength = 1)]
    public required string Solution
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CommonShippingRequirements? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Modes.ValueEquals(other.Modes)
            && Solution.ValueEquals(other.Solution)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Modes);
        hash.AddValue(Solution);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
