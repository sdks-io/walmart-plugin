using System;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Refund details for a single order line.
/// </summary>
public record RefundOrderLine
{
    [JsonPropertyName("lineNumber")]
    public required string LineNumber
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Canonical monetary amount (string value + ISO 4217 currency code).
    /// </summary>
    [JsonPropertyName("refundAmount")]
    public required Money RefundAmount
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Indicates whether the refund is issued for a return (<c>RETURN</c>),
    /// cancellation (<c>CANCELLATION</c>), or goodwill adjustment (<c>GOODWILL</c>).
    /// </summary>
    [JsonPropertyName("refundType")]
    public required RefundType RefundType
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Optional explanation for the refund, up to 500 characters. For example, "Customer returned item due to defect."
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("reason")]
    [MaxLength(500)]
    public string? Reason { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
