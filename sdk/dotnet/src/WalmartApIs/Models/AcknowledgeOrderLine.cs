using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Order line and status to acknowledge.
/// </summary>
public record AcknowledgeOrderLine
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
    /// Status code indicating the acknowledgment of the order line.
    /// </summary>
    [JsonInclude]
    [JsonPropertyName("statusCode")]
    public string StatusCode { get; private init; } = "Acknowledged";

    /// <summary>
    /// Quantity of the order line being acknowledged.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("statusQuantity")]
    public QuantityWithUnit? StatusQuantity { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
