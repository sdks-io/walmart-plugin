using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Order line and reason for cancellation.
/// </summary>
public record CancelOrderLine
{
    /// <summary>
    /// Line identifier within the purchase order.
    /// </summary>
    [JsonPropertyName("lineNumber")]
    public required string LineNumber
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Numeric quantity and its unit of measure.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("cancelQuantity")]
    public QuantityWithUnit? CancelQuantity { get; init; }

    /// <summary>
    /// Reason for canceling the order line.
    /// </summary>
    [JsonPropertyName("cancellationReason")]
    public required CancellationReason CancellationReason
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
