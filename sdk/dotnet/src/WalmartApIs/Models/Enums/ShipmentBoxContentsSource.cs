using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// How box contents were declared for this shipment (upstream <c>BoxContentsSource</c>). NOTE: distinct vocabulary from the shared <c>BoxContentInformationSource</c> enum used on <c>Box</c> -- that schema models a DIFFERENT upstream concept (box-level packing-plan input) with its own <c>BOX_CONTENT_PROVIDED</c>/<c>MANUAL_PROCESS</c>/<c>BARCODE_2D</c> values; do not conflate the two.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<ShipmentBoxContentsSource>))]
public sealed class ShipmentBoxContentsSource : OpenStringEnum<ShipmentBoxContentsSource>
{
    private ShipmentBoxContentsSource(string value) : base(value)
    {
    }

    public static readonly ShipmentBoxContentsSource _2DBarcode = new("2D_BARCODE");

    public static readonly ShipmentBoxContentsSource None = new("NONE");

    public TResult Match<TResult>(Func<TResult> on_2DBarcode, Func<TResult> onNone, Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == _2DBarcode => on_2DBarcode(),
            _ when this == None => onNone(),
            _ => otherwise(Value)
        };

    public void Match(Action on_2DBarcode, Action onNone, Action<string> otherwise)
    {
        if (this == _2DBarcode) on_2DBarcode();
        else if (this == None) onNone();
        else otherwise(Value);
    }
}
