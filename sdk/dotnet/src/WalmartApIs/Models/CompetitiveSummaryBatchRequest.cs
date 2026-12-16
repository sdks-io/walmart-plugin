using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Request body for the <c>getCompetitiveSummary</c> operation.
/// </summary>
public record CompetitiveSummaryBatchRequest
{
    /// <summary>
    /// Competitive summary requests to process in the batch. Contains at least one request.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("requests")]
    [MinLength(1)]
    public IReadOnlyList<CompetitiveSummaryRequest>? Requests { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CompetitiveSummaryBatchRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Requests.ValueEquals(other.Requests)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Requests);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
