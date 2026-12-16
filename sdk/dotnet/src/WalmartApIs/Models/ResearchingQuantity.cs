using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Core.Validation.Attributes;

namespace WalmartApIs.Models;

/// <summary>
/// Units under investigation for inventory discrepancies.
/// </summary>
public record ResearchingQuantity
{
    /// <summary>
    /// Total units currently under investigation.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("totalResearchingQuantity")]
    [Minimum(0)]
    public int? TotalResearchingQuantity { get; init; }

    /// <summary>
    /// Breakdown of researching units by investigation duration.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("researchingQuantityBreakdown")]
    public IReadOnlyList<ResearchingQuantityEntry>? ResearchingQuantityBreakdown { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ResearchingQuantity? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return TotalResearchingQuantity.ValueEquals(other.TotalResearchingQuantity)
            && ResearchingQuantityBreakdown.ValueEquals(other.ResearchingQuantityBreakdown)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(TotalResearchingQuantity);
        hash.AddValue(ResearchingQuantityBreakdown);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
