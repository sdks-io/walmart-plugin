using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

[JsonConverter(typeof(StringEnumConverter<LabelType>))]
public sealed class LabelType : OpenStringEnum<LabelType>
{
    private LabelType(string value) : base(value)
    {
    }

    public static readonly LabelType Unique = new("UNIQUE");

    public static readonly LabelType Barcode2D = new("BARCODE_2D");

    public static readonly LabelType Pallet = new("PALLET");

    public TResult Match<TResult>(Func<TResult> onUnique,
        Func<TResult> onBarcode2D,
        Func<TResult> onPallet,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == Unique => onUnique(),
            _ when this == Barcode2D => onBarcode2D(),
            _ when this == Pallet => onPallet(),
            _ => otherwise(Value)
        };

    public void Match(Action onUnique, Action onBarcode2D, Action onPallet, Action<string> otherwise)
    {
        if (this == Unique) onUnique();
        else if (this == Barcode2D) onBarcode2D();
        else if (this == Pallet) onPallet();
        else otherwise(Value);
    }
}
