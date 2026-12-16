using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// Selects which filter combination <c>getShipments</c> applies (upstream <c>QueryType</c>).
/// </summary>
[JsonConverter(typeof(StringEnumConverter<ShipmentsQueryType>))]
public sealed class ShipmentsQueryType : OpenStringEnum<ShipmentsQueryType>
{
    private ShipmentsQueryType(string value) : base(value)
    {
    }

    public static readonly ShipmentsQueryType Shipment = new("SHIPMENT");

    public static readonly ShipmentsQueryType DateRange = new("DATE_RANGE");

    public static readonly ShipmentsQueryType NextToken = new("NEXT_TOKEN");

    public TResult Match<TResult>(Func<TResult> onShipment,
        Func<TResult> onDateRange,
        Func<TResult> onNextToken,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == Shipment => onShipment(),
            _ when this == DateRange => onDateRange(),
            _ when this == NextToken => onNextToken(),
            _ => otherwise(Value)
        };

    public void Match(Action onShipment, Action onDateRange, Action onNextToken, Action<string> otherwise)
    {
        if (this == Shipment) onShipment();
        else if (this == DateRange) onDateRange();
        else if (this == NextToken) onNextToken();
        else otherwise(Value);
    }
}
