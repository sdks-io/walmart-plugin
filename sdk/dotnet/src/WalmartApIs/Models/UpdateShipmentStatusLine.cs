using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Order line affected by the shipment status update.
/// </summary>
public record UpdateShipmentStatusLine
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
    [JsonPropertyName("statusQuantity")]
    public QuantityWithUnit? StatusQuantity { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
