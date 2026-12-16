using System;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Summary information about a shipment.
/// </summary>
public record CommonShipmentSummary
{
    /// <summary>
    /// Identifier of a shipment. A shipment contains the boxes and units being inbounded.
    /// </summary>
    [JsonPropertyName("shipmentId")]
    [StringLength(38, MinimumLength = 1)]
    [RegularExpression("^[a-zA-Z0-9-]*$")]
    public required string ShipmentId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// The status of a shipment. Possible values: <c>PENDING_SHIPMENT_DETAILS</c>, <c>CARRIER_PENDING</c>, <c>TRACKING_NEEDED</c>, <c>ISSUES</c>, <c>OUT_FOR_DELIVERY</c>, <c>AWAITING_TRANSIT</c>, <c>IN_TRANSIT</c>, <c>TRANSFER_IN_PROGRESS</c>, <c>ARRIVED</c>, <c>RECEIVING</c>, <c>COMPLETED</c>, <c>CANCELLED</c>, <c>CLOSED</c>, <c>UNCONFIRMED</c>, <c>PROCESSING</c>. (aligned with the Inbound Order Workflow upstream vocabulary)
    /// </summary>
    [JsonPropertyName("status")]
    [StringLength(1024, MinimumLength = 1)]
    public required string Status
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
