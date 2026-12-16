using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// Labeling requirement for the shipment (upstream <c>LabelPrepType</c>). NOTE : upstream renamed the first value from <c>NO_LABEL</c> to <c>SELLER_LABEL</c> -- same meaning (seller supplies their own label), clearer name.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<LabelPrepType>))]
public sealed class LabelPrepType : OpenStringEnum<LabelPrepType>
{
    private LabelPrepType(string value) : base(value)
    {
    }

    public static readonly LabelPrepType SellerLabel = new("SELLER_LABEL");

    public static readonly LabelPrepType WalmartLabel = new("WALMART_LABEL");

    public TResult Match<TResult>(Func<TResult> onSellerLabel,
        Func<TResult> onWalmartLabel,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == SellerLabel => onSellerLabel(),
            _ when this == WalmartLabel => onWalmartLabel(),
            _ => otherwise(Value)
        };

    public void Match(Action onSellerLabel, Action onWalmartLabel, Action<string> otherwise)
    {
        if (this == SellerLabel) onSellerLabel();
        else if (this == WalmartLabel) onWalmartLabel();
        else otherwise(Value);
    }
}
