using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Records the verification outcome for a regulated order.
/// If <c>verificationStatus</c> is <c>REJECTED</c>, you must provide the <c>rejectionReason</c>.
/// </summary>
public record UpdateVerificationStatusRequest
{
    /// <summary>
    /// Outcome of buyer identity or age verification at pickup.
    /// </summary>
    [JsonPropertyName("verificationStatus")]
    public required VerificationStatus VerificationStatus
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Reason verification was rejected. Required when <c>verificationStatus</c> is <c>REJECTED</c>. Ignored
    /// for <c>APPROVED</c>.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("rejectionReason")]
    public RejectionReason? RejectionReason { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
