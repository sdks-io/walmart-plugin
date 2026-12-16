using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// ACTIVE enables the supply source; INACTIVE disables it.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<StatusShippingManagement>))]
public sealed class StatusShippingManagement : OpenStringEnum<StatusShippingManagement>
{
    private StatusShippingManagement(string value) : base(value)
    {
    }

    public static readonly StatusShippingManagement Active = new("ACTIVE");

    public static readonly StatusShippingManagement Inactive = new("INACTIVE");

    public TResult Match<TResult>(Func<TResult> onActive, Func<TResult> onInactive, Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == Active => onActive(),
            _ when this == Inactive => onInactive(),
            _ => otherwise(Value)
        };

    public void Match(Action onActive, Action onInactive, Action<string> otherwise)
    {
        if (this == Active) onActive();
        else if (this == Inactive) onInactive();
        else otherwise(Value);
    }
}
