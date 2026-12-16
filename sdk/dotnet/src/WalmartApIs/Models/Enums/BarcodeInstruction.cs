using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// Guidance on which barcode a seller should use when labeling an item.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<BarcodeInstruction>))]
public sealed class BarcodeInstruction : OpenStringEnum<BarcodeInstruction>
{
    private BarcodeInstruction(string value) : base(value)
    {
    }

    public static readonly BarcodeInstruction RequiresFnskuLabel = new("RequiresFNSKULabel");

    public static readonly BarcodeInstruction CanUseOriginalBarcode = new("CanUseOriginalBarcode");

    public static readonly BarcodeInstruction MustProvideSellerSku = new("MustProvideSellerSKU");

    public TResult Match<TResult>(Func<TResult> onRequiresFnskuLabel,
        Func<TResult> onCanUseOriginalBarcode,
        Func<TResult> onMustProvideSellerSku,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == RequiresFnskuLabel => onRequiresFnskuLabel(),
            _ when this == CanUseOriginalBarcode => onCanUseOriginalBarcode(),
            _ when this == MustProvideSellerSku => onMustProvideSellerSku(),
            _ => otherwise(Value)
        };

    public void Match(Action onRequiresFnskuLabel,
        Action onCanUseOriginalBarcode,
        Action onMustProvideSellerSku,
        Action<string> otherwise)
    {
        if (this == RequiresFnskuLabel) onRequiresFnskuLabel();
        else if (this == CanUseOriginalBarcode) onCanUseOriginalBarcode();
        else if (this == MustProvideSellerSku) onMustProvideSellerSku();
        else otherwise(Value);
    }
}
