using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// Fulfillment type for the offer. Possible values are <c>WFS</c> and <c>SELLER</c>.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<FulfillmentTypeProductPricing>))]
public sealed class FulfillmentTypeProductPricing : OpenStringEnum<FulfillmentTypeProductPricing>
{
    private FulfillmentTypeProductPricing(string value) : base(value)
    {
    }

    public static readonly FulfillmentTypeProductPricing Wfs = new("WFS");

    public static readonly FulfillmentTypeProductPricing Seller = new("SELLER");

    public TResult Match<TResult>(Func<TResult> onWfs, Func<TResult> onSeller, Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == Wfs => onWfs(),
            _ when this == Seller => onSeller(),
            _ => otherwise(Value)
        };

    public void Match(Action onWfs, Action onSeller, Action<string> otherwise)
    {
        if (this == Wfs) onWfs();
        else if (this == Seller) onSeller();
        else otherwise(Value);
    }
}
