using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Carrier, tracking number, and shipment details.
/// </summary>
public record TrackingInfo
{
    /// <summary>
    /// Carrier responsible for the shipment.
    /// </summary>
    [JsonPropertyName("carrier")]
    public required Carrier Carrier
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Carrier tracking number for the shipment.
    /// </summary>
    [JsonPropertyName("trackingNumber")]
    public required string TrackingNumber
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Date and time when the shipment was shipped, in ISO 8601 format.
    /// </summary>
    [JsonPropertyName("shippedDate")]
    public required DateTimeOffset ShippedDate { get; init; }

    /// <summary>
    /// Shipping service method for the shipment.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("methodCode")]
    public MethodCode? MethodCode { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
