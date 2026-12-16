using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// Party responsible for the prep. Possible values: SELLER, WALMART.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<PrepOwner>))]
public sealed class PrepOwner : OpenStringEnum<PrepOwner>
{
    private PrepOwner(string value) : base(value)
    {
    }

    public static readonly PrepOwner Seller = new("SELLER");

    public static readonly PrepOwner Walmart = new("WALMART");

    public TResult Match<TResult>(Func<TResult> onSeller, Func<TResult> onWalmart, Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == Seller => onSeller(),
            _ when this == Walmart => onWalmart(),
            _ => otherwise(Value)
        };

    public void Match(Action onSeller, Action onWalmart, Action<string> otherwise)
    {
        if (this == Seller) onSeller();
        else if (this == Walmart) onWalmart();
        else otherwise(Value);
    }
}
