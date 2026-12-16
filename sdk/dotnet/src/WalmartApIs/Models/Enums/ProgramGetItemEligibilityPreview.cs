using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

[JsonConverter(typeof(StringEnumConverter<ProgramGetItemEligibilityPreview>))]
public sealed class ProgramGetItemEligibilityPreview : OpenStringEnum<ProgramGetItemEligibilityPreview>
{
    private ProgramGetItemEligibilityPreview(string value) : base(value)
    {
    }

    public static readonly ProgramGetItemEligibilityPreview Inbound = new("INBOUND");

    public static readonly ProgramGetItemEligibilityPreview Commingling = new("COMMINGLING");

    public TResult Match<TResult>(Func<TResult> onInbound,
        Func<TResult> onCommingling,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == Inbound => onInbound(),
            _ when this == Commingling => onCommingling(),
            _ => otherwise(Value)
        };

    public void Match(Action onInbound, Action onCommingling, Action<string> otherwise)
    {
        if (this == Inbound) onInbound();
        else if (this == Commingling) onCommingling();
        else otherwise(Value);
    }
}
