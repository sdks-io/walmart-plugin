using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// Program for which the item's eligibility is being evaluated.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<Program>))]
public sealed class Program : OpenStringEnum<Program>
{
    private Program(string value) : base(value)
    {
    }

    public static readonly Program Inbound = new("INBOUND");

    public static readonly Program Commingling = new("COMMINGLING");

    public TResult Match<TResult>(Func<TResult> onInbound,
        Func<TResult> onCommingling,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == Inbound => onInbound(),
            _ when this == Commingling => onCommingling(),
            _ => otherwise(Value)
        };

    public void Match(Action onInbound, Action onCommingling, Action<string> otherwise)
    {
        if (this == Inbound) onInbound();
        else if (this == Commingling) onCommingling();
        else otherwise(Value);
    }
}
