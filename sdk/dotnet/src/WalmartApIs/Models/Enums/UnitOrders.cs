using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// Unit of measure for the quantity.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<UnitOrders>))]
public sealed class UnitOrders : OpenStringEnum<UnitOrders>
{
    private UnitOrders(string value) : base(value)
    {
    }

    public static readonly UnitOrders Ea = new("EA");

    public static readonly UnitOrders Each = new("EACH");

    public static readonly UnitOrders Case = new("CASE");

    public static readonly UnitOrders Carton = new("CARTON");

    public TResult Match<TResult>(Func<TResult> onEa,
        Func<TResult> onEach,
        Func<TResult> onCase,
        Func<TResult> onCarton,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == Ea => onEa(),
            _ when this == Each => onEach(),
            _ when this == Case => onCase(),
            _ when this == Carton => onCarton(),
            _ => otherwise(Value)
        };

    public void Match(Action onEa, Action onEach, Action onCase, Action onCarton, Action<string> otherwise)
    {
        if (this == Ea) onEa();
        else if (this == Each) onEach();
        else if (this == Case) onCase();
        else if (this == Carton) onCarton();
        else otherwise(Value);
    }
}
