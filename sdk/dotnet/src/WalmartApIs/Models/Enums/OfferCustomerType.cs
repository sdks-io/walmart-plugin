using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// Indicates whether the offer is business-to-consumer (<c>B2C</c>) or business-to-business (<c>B2B</c>).
/// </summary>
[JsonConverter(typeof(StringEnumConverter<OfferCustomerType>))]
public sealed class OfferCustomerType : OpenStringEnum<OfferCustomerType>
{
    private OfferCustomerType(string value) : base(value)
    {
    }

    public static readonly OfferCustomerType B2C = new("B2C");

    public static readonly OfferCustomerType B2B = new("B2B");

    public TResult Match<TResult>(Func<TResult> onB2C, Func<TResult> onB2B, Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == B2C => onB2C(),
            _ when this == B2B => onB2B(),
            _ => otherwise(Value)
        };

    public void Match(Action onB2C, Action onB2B, Action<string> otherwise)
    {
        if (this == B2C) onB2C();
        else if (this == B2B) onB2B();
        else otherwise(Value);
    }
}
