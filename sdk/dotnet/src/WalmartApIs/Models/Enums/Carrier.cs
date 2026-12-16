using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// Carrier responsible for the shipment.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<Carrier>))]
public sealed class Carrier : OpenStringEnum<Carrier>
{
    private Carrier(string value) : base(value)
    {
    }

    public static readonly Carrier Ups = new("UPS");

    public static readonly Carrier Usps = new("USPS");

    public static readonly Carrier FedEx = new("FedEx");

    public static readonly Carrier OnTrac = new("OnTrac");

    public static readonly Carrier LaserShip = new("LaserShip");

    public static readonly Carrier WalmartGround = new("WALMART_GROUND");

    public static readonly Carrier Other = new("OTHER");

    public TResult Match<TResult>(Func<TResult> onUps,
        Func<TResult> onUsps,
        Func<TResult> onFedEx,
        Func<TResult> onOnTrac,
        Func<TResult> onLaserShip,
        Func<TResult> onWalmartGround,
        Func<TResult> onOther,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == Ups => onUps(),
            _ when this == Usps => onUsps(),
            _ when this == FedEx => onFedEx(),
            _ when this == OnTrac => onOnTrac(),
            _ when this == LaserShip => onLaserShip(),
            _ when this == WalmartGround => onWalmartGround(),
            _ when this == Other => onOther(),
            _ => otherwise(Value)
        };

    public void Match(Action onUps,
        Action onUsps,
        Action onFedEx,
        Action onOnTrac,
        Action onLaserShip,
        Action onWalmartGround,
        Action onOther,
        Action<string> otherwise)
    {
        if (this == Ups) onUps();
        else if (this == Usps) onUsps();
        else if (this == FedEx) onFedEx();
        else if (this == OnTrac) onOnTrac();
        else if (this == LaserShip) onLaserShip();
        else if (this == WalmartGround) onWalmartGround();
        else if (this == Other) onOther();
        else otherwise(Value);
    }
}
