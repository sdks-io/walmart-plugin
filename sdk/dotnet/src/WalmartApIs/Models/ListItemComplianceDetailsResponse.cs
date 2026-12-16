using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// The <c>listItemComplianceDetails</c> response.
/// </summary>
public record ListItemComplianceDetailsResponse
{
    /// <summary>
    /// List of compliance details.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("complianceDetails")]
    public IReadOnlyList<CommonComplianceDetail>? ComplianceDetails { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ListItemComplianceDetailsResponse? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return ComplianceDetails.ValueEquals(other.ComplianceDetails)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(ComplianceDetails);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
