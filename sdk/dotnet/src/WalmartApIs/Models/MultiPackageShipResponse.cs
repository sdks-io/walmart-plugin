using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Multi-package shipment confirmation, including the number of packages accepted.
/// </summary>
public record MultiPackageShipResponse
{
    /// <summary>
    /// Purchase order identifier assigned by Walmart.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("purchaseOrderId")]
    public string? PurchaseOrderId { get; init; }

    /// <summary>
    /// Date and time when the shipment was recorded, in ISO 8601 format.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shippedAt")]
    public DateTimeOffset? ShippedAt { get; init; }

    /// <summary>
    /// Number of package entries accepted from the shipment request.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("packagesAccepted")]
    public int? PackagesAccepted { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
