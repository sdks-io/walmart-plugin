using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Order line and tracking information for a shipment.
/// </summary>
public record ShipOrderLine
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
    [JsonPropertyName("shipQuantity")]
    public QuantityWithUnit? ShipQuantity { get; init; }

    /// <summary>
    /// Carrier, tracking number, and shipment details.
    /// </summary>
    [JsonPropertyName("trackingInfo")]
    public required TrackingInfo TrackingInfo
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
