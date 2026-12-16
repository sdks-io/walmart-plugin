using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// Indicates the item condition. Possible values are <c>New</c>, <c>Restored</c>, and <c>Pre-Owned</c>.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<ConditionTypeProductPricing>))]
public sealed class ConditionTypeProductPricing : OpenStringEnum<ConditionTypeProductPricing>
{
    private ConditionTypeProductPricing(string value) : base(value)
    {
    }

    public static readonly ConditionTypeProductPricing New = new("New");

    public static readonly ConditionTypeProductPricing Restored = new("Restored");

    public static readonly ConditionTypeProductPricing PreOwned = new("Pre-Owned");

    public TResult Match<TResult>(Func<TResult> onNew,
        Func<TResult> onRestored,
        Func<TResult> onPreOwned,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == New => onNew(),
            _ when this == Restored => onRestored(),
            _ when this == PreOwned => onPreOwned(),
            _ => otherwise(Value)
        };

    public void Match(Action onNew, Action onRestored, Action onPreOwned, Action<string> otherwise)
    {
        if (this == New) onNew();
        else if (this == Restored) onRestored();
        else if (this == PreOwned) onPreOwned();
        else otherwise(Value);
    }
}
