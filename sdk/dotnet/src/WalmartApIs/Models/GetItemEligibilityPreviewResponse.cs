using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Response containing the eligibility preview for the requested item and program.
/// </summary>
public record GetItemEligibilityPreviewResponse
{
    /// <summary>
    /// Eligibility result for the requested item and program.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("payload")]
    public ItemEligibilityPreviewPayload? Payload { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
