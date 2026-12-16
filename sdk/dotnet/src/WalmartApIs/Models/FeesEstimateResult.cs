using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Fee estimate result for one item, including the outcome, estimated fees, or error
/// information.
/// </summary>
public record FeesEstimateResult
{
    /// <summary>
    /// Outcome of the fee estimate.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("Status")]
    public StatusProductFees? Status { get; init; }

    /// <summary>
    /// Item identifier and request information associated with the fee estimate result.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("FeesEstimateIdentifier")]
    public FeesEstimateIdentifier? FeesEstimateIdentifier { get; init; }

    /// <summary>
    /// Estimated fees for the item, including the total estimate and individual fee components.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("FeesEstimate")]
    public FeesEstimate? FeesEstimate { get; init; }

    /// <summary>
    /// Error information returned when a fee estimate cannot be calculated.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("Error")]
    public FeesEstimateError? Error { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
