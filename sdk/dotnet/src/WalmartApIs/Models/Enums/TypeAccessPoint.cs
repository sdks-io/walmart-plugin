using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

[JsonConverter(typeof(StringEnumConverter<TypeAccessPoint>))]
public sealed class TypeAccessPoint : OpenStringEnum<TypeAccessPoint>
{
    private TypeAccessPoint(string value) : base(value)
    {
    }

    public static readonly TypeAccessPoint Pickup = new("PICKUP");

    public static readonly TypeAccessPoint Dropoff = new("DROPOFF");

    public TResult Match<TResult>(Func<TResult> onPickup, Func<TResult> onDropoff, Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == Pickup => onPickup(),
            _ when this == Dropoff => onDropoff(),
            _ => otherwise(Value)
        };

    public void Match(Action onPickup, Action onDropoff, Action<string> otherwise)
    {
        if (this == Pickup) onPickup();
        else if (this == Dropoff) onDropoff();
        else otherwise(Value);
    }
}
