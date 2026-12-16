using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Request to record shipment status for specified order lines.
/// </summary>
public record UpdateShipmentStatusRequest
{
    /// <summary>
    /// Shipment status to record. For completed deliveries, use the dedicated delivery operation.
    /// </summary>
    [JsonPropertyName("shipmentStatus")]
    public required ShipmentStatusOrders ShipmentStatus
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Date and time when the shipment status changed, in ISO 8601 format. If omitted, the service uses its current time.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("statusDate")]
    public DateTimeOffset? StatusDate { get; init; }

    [JsonPropertyName("orderLines")]
    [MinLength(1)]
    public required IReadOnlyList<UpdateShipmentStatusLine> OrderLines
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(UpdateShipmentStatusRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return ShipmentStatus.ValueEquals(other.ShipmentStatus)
            && StatusDate.ValueEquals(other.StatusDate)
            && OrderLines.ValueEquals(other.OrderLines)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(ShipmentStatus);
        hash.AddValue(StatusDate);
        hash.AddValue(OrderLines);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
