using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// The status of a shipment, as returned by <c>getShipments</c> (upstream <c>ShipmentStatusList</c> / <c>ShipmentData.ShipmentStatus</c>). A hard enum here is safe -- this is a net-new v4 response shape with no pre-existing consumers, unlike the free-string <c>Shipment.status</c> field on the <c>getShipment</c> sibling op (which carries the same vocabulary PLUS <c>UNCONFIRMED</c>, kept as a free string there for that op's own historical reasons).
/// </summary>
[JsonConverter(typeof(StringEnumConverter<ShipmentStatus>))]
public sealed class ShipmentStatus : OpenStringEnum<ShipmentStatus>
{
    private ShipmentStatus(string value) : base(value)
    {
    }

    public static readonly ShipmentStatus PendingShipmentDetails = new("PENDING_SHIPMENT_DETAILS");

    public static readonly ShipmentStatus CarrierPending = new("CARRIER_PENDING");

    public static readonly ShipmentStatus TrackingNeeded = new("TRACKING_NEEDED");

    public static readonly ShipmentStatus Issues = new("ISSUES");

    public static readonly ShipmentStatus OutForDelivery = new("OUT_FOR_DELIVERY");

    public static readonly ShipmentStatus AwaitingTransit = new("AWAITING_TRANSIT");

    public static readonly ShipmentStatus InTransit = new("IN_TRANSIT");

    public static readonly ShipmentStatus TransferInProgress = new("TRANSFER_IN_PROGRESS");

    public static readonly ShipmentStatus Arrived = new("ARRIVED");

    public static readonly ShipmentStatus Receiving = new("RECEIVING");

    public static readonly ShipmentStatus Completed = new("COMPLETED");

    public static readonly ShipmentStatus Cancelled = new("CANCELLED");

    public static readonly ShipmentStatus Closed = new("CLOSED");

    public static readonly ShipmentStatus Processing = new("PROCESSING");

    public TResult Match<TResult>(Func<TResult> onPendingShipmentDetails,
        Func<TResult> onCarrierPending,
        Func<TResult> onTrackingNeeded,
        Func<TResult> onIssues,
        Func<TResult> onOutForDelivery,
        Func<TResult> onAwaitingTransit,
        Func<TResult> onInTransit,
        Func<TResult> onTransferInProgress,
        Func<TResult> onArrived,
        Func<TResult> onReceiving,
        Func<TResult> onCompleted,
        Func<TResult> onCancelled,
        Func<TResult> onClosed,
        Func<TResult> onProcessing,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == PendingShipmentDetails => onPendingShipmentDetails(),
            _ when this == CarrierPending => onCarrierPending(),
            _ when this == TrackingNeeded => onTrackingNeeded(),
            _ when this == Issues => onIssues(),
            _ when this == OutForDelivery => onOutForDelivery(),
            _ when this == AwaitingTransit => onAwaitingTransit(),
            _ when this == InTransit => onInTransit(),
            _ when this == TransferInProgress => onTransferInProgress(),
            _ when this == Arrived => onArrived(),
            _ when this == Receiving => onReceiving(),
            _ when this == Completed => onCompleted(),
            _ when this == Cancelled => onCancelled(),
            _ when this == Closed => onClosed(),
            _ when this == Processing => onProcessing(),
            _ => otherwise(Value)
        };

    public void Match(Action onPendingShipmentDetails,
        Action onCarrierPending,
        Action onTrackingNeeded,
        Action onIssues,
        Action onOutForDelivery,
        Action onAwaitingTransit,
        Action onInTransit,
        Action onTransferInProgress,
        Action onArrived,
        Action onReceiving,
        Action onCompleted,
        Action onCancelled,
        Action onClosed,
        Action onProcessing,
        Action<string> otherwise)
    {
        if (this == PendingShipmentDetails) onPendingShipmentDetails();
        else if (this == CarrierPending) onCarrierPending();
        else if (this == TrackingNeeded) onTrackingNeeded();
        else if (this == Issues) onIssues();
        else if (this == OutForDelivery) onOutForDelivery();
        else if (this == AwaitingTransit) onAwaitingTransit();
        else if (this == InTransit) onInTransit();
        else if (this == TransferInProgress) onTransferInProgress();
        else if (this == Arrived) onArrived();
        else if (this == Receiving) onReceiving();
        else if (this == Completed) onCompleted();
        else if (this == Cancelled) onCancelled();
        else if (this == Closed) onClosed();
        else if (this == Processing) onProcessing();
        else otherwise(Value);
    }
}
