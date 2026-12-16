using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// Shipment status to record. For completed deliveries, use the dedicated delivery operation.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<ShipmentStatusOrders>))]
public sealed class ShipmentStatusOrders : OpenStringEnum<ShipmentStatusOrders>
{
    private ShipmentStatusOrders(string value) : base(value)
    {
    }

    public static readonly ShipmentStatusOrders ReadyForPickup = new("READY_FOR_PICKUP");

    public static readonly ShipmentStatusOrders PickedUp = new("PICKED_UP");

    public static readonly ShipmentStatusOrders InTransit = new("IN_TRANSIT");

    public static readonly ShipmentStatusOrders OutForDelivery = new("OUT_FOR_DELIVERY");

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
