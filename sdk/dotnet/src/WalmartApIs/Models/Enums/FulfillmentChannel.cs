using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// Fulfillment channel for the offer listing. Possible values are <c>WFS</c> and <c>SELLER</c>.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<FulfillmentChannel>))]
public sealed class FulfillmentChannel : OpenStringEnum<FulfillmentChannel>
{
    private FulfillmentChannel(string value) : base(value)
    {
    }

    public static readonly FulfillmentChannel Wfs = new("WFS");

    public static readonly FulfillmentChannel Seller = new("SELLER");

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
