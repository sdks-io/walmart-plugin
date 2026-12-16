using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Core.Validation.Attributes;

namespace WalmartApIs.Models;

/// <summary>
/// HTTP status information associated with the response.
/// </summary>
public record GetOffersHttpStatusLine
{
    /// <summary>
    /// HTTP status code returned for the response.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("statusCode")]
    [Minimum(100)]
    [Maximum(599)]
    public int? StatusCode { get; init; }

    /// <summary>
    /// HTTP reason phrase returned for the response.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("reasonPhrase")]
    public string? ReasonPhrase { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
