using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Fee estimate result and any errors returned for a single-item request.
/// </summary>
public record GetMyFeesEstimateResponse
{
    /// <summary>
    /// Fee estimate result returned for a single-item request.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("payload")]
    public GetMyFeesEstimateResult? Payload { get; init; }

    /// <summary>
    /// RFC 9457 problem details object returned by a failed request. Carries the RFC 9457 standard members plus an <c>errors</c> extension member listing each individual error. Clients must ignore members they don't recognise (RFC 9457 section 3.2).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("errors")]
    public ErrorList? Errors { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
