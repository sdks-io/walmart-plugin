using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// Unit used for package length, width, and height. Default: <c>IN</c>.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<DimensionUnit>))]
public sealed class DimensionUnit : OpenStringEnum<DimensionUnit>
{
    private DimensionUnit(string value) : base(value)
    {
    }

    public static readonly DimensionUnit In = new("IN");

    public static readonly DimensionUnit Cm = new("CM");

    public TResult Match<TResult>(Func<TResult> onIn, Func<TResult> onCm, Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == In => onIn(),
            _ when this == Cm => onCm(),
            _ => otherwise(Value)
        };

    public void Match(Action onIn, Action onCm, Action<string> otherwise)
    {
        if (this == In) onIn();
        else if (this == Cm) onCm();
        else otherwise(Value);
    }
}
