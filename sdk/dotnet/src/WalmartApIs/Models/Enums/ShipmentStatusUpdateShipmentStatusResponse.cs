using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// Shipment status recorded for the specified order lines.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<ShipmentStatusUpdateShipmentStatusResponse>))]
public sealed class ShipmentStatusUpdateShipmentStatusResponse : OpenStringEnum<ShipmentStatusUpdateShipmentStatusResponse>
{
    private ShipmentStatusUpdateShipmentStatusResponse(string value) : base(value)
    {
    }

    public static readonly ShipmentStatusUpdateShipmentStatusResponse ReadyForPickup = new("READY_FOR_PICKUP");

    public static readonly ShipmentStatusUpdateShipmentStatusResponse PickedUp = new("PICKED_UP");

    public static readonly ShipmentStatusUpdateShipmentStatusResponse InTransit = new("IN_TRANSIT");

    public static readonly ShipmentStatusUpdateShipmentStatusResponse OutForDelivery = new("OUT_FOR_DELIVERY");

    public TResult Match<TResult>(Func<TResult> onReadyForPickup,
        Func<TResult> onPickedUp,
        Func<TResult> onInTransit,
        Func<TResult> onOutForDelivery,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == ReadyForPickup => onReadyForPickup(),
            _ when this == PickedUp => onPickedUp(),
            _ when this == InTransit => onInTransit(),
            _ when this == OutForDelivery => onOutForDelivery(),
            _ => otherwise(Value)
        };

    public void Match(Action onReadyForPickup,
        Action onPickedUp,
        Action onInTransit,
        Action onOutForDelivery,
        Action<string> otherwise)
    {
        if (this == ReadyForPickup) onReadyForPickup();
        else if (this == PickedUp) onPickedUp();
        else if (this == InTransit) onInTransit();
        else if (this == OutForDelivery) onOutForDelivery();
        else otherwise(Value);
    }
}
