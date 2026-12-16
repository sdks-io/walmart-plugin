using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Verification requirements for an order containing regulated items.
/// </summary>
public record GetOrderRegulatedInfoResponse
{
    /// <summary>
    /// Age and identity verification requirements associated with an order.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("payload")]
    public RegulatedInfo? Payload { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
