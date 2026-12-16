using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Pricing and fulfillment information for a single-item fee estimate request.
/// </summary>
public record GetMyFeesEstimateRequest
{
    /// <summary>
    /// Pricing and fulfillment information used to estimate fees for an item.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("FeesEstimateRequest")]
    public FeesEstimateRequest? FeesEstimateRequest { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
