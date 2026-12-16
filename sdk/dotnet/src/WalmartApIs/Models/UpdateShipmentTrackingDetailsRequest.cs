using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// The <c>updateShipmentTrackingDetails</c> request.
/// </summary>
public record UpdateShipmentTrackingDetailsRequest
{
    /// <summary>
    /// Tracking information input for LTL and SPD shipments.
    /// </summary>
    [JsonPropertyName("trackingDetails")]
    public required CommonTrackingDetailsInput TrackingDetails
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
