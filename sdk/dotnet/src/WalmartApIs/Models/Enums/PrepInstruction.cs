using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// A single preparation action applicable to an item.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<PrepInstruction>))]
public sealed class PrepInstruction : OpenStringEnum<PrepInstruction>
{
    private PrepInstruction(string value) : base(value)
    {
    }

    public static readonly PrepInstruction Polybagging = new("Polybagging");

    public static readonly PrepInstruction BubbleWrapping = new("BubbleWrapping");

    public static readonly PrepInstruction Taping = new("Taping");

    public static readonly PrepInstruction NoPrep = new("NoPrep");

    public static readonly PrepInstruction Labeling = new("Labeling");

    public TResult Match<TResult>(Func<TResult> onPolybagging,
        Func<TResult> onBubbleWrapping,
        Func<TResult> onTaping,
        Func<TResult> onNoPrep,
        Func<TResult> onLabeling,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == Polybagging => onPolybagging(),
            _ when this == BubbleWrapping => onBubbleWrapping(),
            _ when this == Taping => onTaping(),
            _ when this == NoPrep => onNoPrep(),
            _ when this == Labeling => onLabeling(),
            _ => otherwise(Value)
        };

    public void Match(Action onPolybagging,
        Action onBubbleWrapping,
        Action onTaping,
        Action onNoPrep,
        Action onLabeling,
        Action<string> otherwise)
    {
        if (this == Polybagging) onPolybagging();
        else if (this == BubbleWrapping) onBubbleWrapping();
        else if (this == Taping) onTaping();
        else if (this == NoPrep) onNoPrep();
        else if (this == Labeling) onLabeling();
        else otherwise(Value);
    }
}
