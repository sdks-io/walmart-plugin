using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Fee estimate result returned for a single-item request.
/// </summary>
public record GetMyFeesEstimateResult
{
    /// <summary>
    /// Fee estimate result for one item, including the outcome, estimated fees, or error
    /// information.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("FeesEstimateResult")]
    public FeesEstimateResult? FeesEstimateResult { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
