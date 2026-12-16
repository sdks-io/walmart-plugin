using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

[JsonConverter(typeof(StringEnumConverter<ShipmentStatusMerchantFulfillmentSellerFulfilledLabels>))]
public sealed class ShipmentStatusMerchantFulfillmentSellerFulfilledLabels : OpenStringEnum<ShipmentStatusMerchantFulfillmentSellerFulfilledLabels>
{
    private ShipmentStatusMerchantFulfillmentSellerFulfilledLabels(string value) : base(value)
    {
    }

    public static readonly ShipmentStatusMerchantFulfillmentSellerFulfilledLabels Purchased = new("PURCHASED");

    public static readonly ShipmentStatusMerchantFulfillmentSellerFulfilledLabels Refunded = new("REFUNDED");

    public static readonly ShipmentStatusMerchantFulfillmentSellerFulfilledLabels Shipped = new("SHIPPED");

    public TResult Match<TResult>(Func<TResult> onPurchased,
        Func<TResult> onRefunded,
        Func<TResult> onShipped,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == Purchased => onPurchased(),
            _ when this == Refunded => onRefunded(),
            _ when this == Shipped => onShipped(),
            _ => otherwise(Value)
        };

    public void Match(Action onPurchased, Action onRefunded, Action onShipped, Action<string> otherwise)
    {
        if (this == Purchased) onPurchased();
        else if (this == Refunded) onRefunded();
        else if (this == Shipped) onShipped();
        else otherwise(Value);
    }
}
