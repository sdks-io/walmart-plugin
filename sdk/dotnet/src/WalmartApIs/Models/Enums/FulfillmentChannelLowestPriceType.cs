using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// Indicates whether the item is fulfilled by Walmart Fulfillment Services (WFS) or by the seller.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<FulfillmentChannelLowestPriceType>))]
public sealed class FulfillmentChannelLowestPriceType : OpenStringEnum<FulfillmentChannelLowestPriceType>
{
    private FulfillmentChannelLowestPriceType(string value) : base(value)
    {
    }

    public static readonly FulfillmentChannelLowestPriceType Wfs = new("WFS");

    public static readonly FulfillmentChannelLowestPriceType Seller = new("SELLER");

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
