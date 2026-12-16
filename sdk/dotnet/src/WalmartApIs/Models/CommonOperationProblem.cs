using System;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// A problem with additional properties persisted to an operation.
/// </summary>
public record CommonOperationProblem
{
    /// <summary>
    /// An error code that identifies the type of error that occurred.
    /// </summary>
    [JsonPropertyName("code")]
    [StringLength(256, MinimumLength = 1)]
    public required string Code
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Additional details that can help the caller understand or fix the issue.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("details")]
    [StringLength(8192, MinimumLength = 0)]
    public string? Details { get; init; }

    /// <summary>
    /// A message that describes the error condition.
    /// </summary>
    [JsonPropertyName("message")]
    [StringLength(2048, MinimumLength = 1)]
    public required string Message
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// The severity of the problem. Possible values: <c>WARNING</c>, <c>ERROR</c>.
    /// </summary>
    [JsonPropertyName("severity")]
    [StringLength(1024, MinimumLength = 1)]
    public required string Severity
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
