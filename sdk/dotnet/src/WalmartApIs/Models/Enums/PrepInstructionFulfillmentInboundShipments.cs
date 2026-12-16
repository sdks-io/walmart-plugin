using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// Type of preparation required. Possible values: BAG, TAPE, WRAP, LABEL.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<PrepInstructionFulfillmentInboundShipments>))]
public sealed class PrepInstructionFulfillmentInboundShipments : OpenStringEnum<PrepInstructionFulfillmentInboundShipments>
{
    private PrepInstructionFulfillmentInboundShipments(string value) : base(value)
    {
    }

    public static readonly PrepInstructionFulfillmentInboundShipments Bag = new("BAG");

    public static readonly PrepInstructionFulfillmentInboundShipments Tape = new("TAPE");

    public static readonly PrepInstructionFulfillmentInboundShipments Wrap = new("WRAP");

    public static readonly PrepInstructionFulfillmentInboundShipments Label = new("LABEL");

    public TResult Match<TResult>(Func<TResult> onBag,
        Func<TResult> onTape,
        Func<TResult> onWrap,
        Func<TResult> onLabel,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == Bag => onBag(),
            _ when this == Tape => onTape(),
            _ when this == Wrap => onWrap(),
            _ when this == Label => onLabel(),
            _ => otherwise(Value)
        };

    public void Match(Action onBag, Action onTape, Action onWrap, Action onLabel, Action<string> otherwise)
    {
        if (this == Bag) onBag();
        else if (this == Tape) onTape();
        else if (this == Wrap) onWrap();
        else if (this == Label) onLabel();
        else otherwise(Value);
    }
}
