using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

[JsonConverter(typeof(StringEnumConverter<IdentifierTypeListingsItems>))]
public sealed class IdentifierTypeListingsItems : OpenStringEnum<IdentifierTypeListingsItems>
{
    private IdentifierTypeListingsItems(string value) : base(value)
    {
    }

    public static readonly IdentifierTypeListingsItems ProductName = new("productName");

    public static readonly IdentifierTypeListingsItems Sku = new("sku");

    public static readonly IdentifierTypeListingsItems Gtin = new("gtin");

    public static readonly IdentifierTypeListingsItems Wpid = new("wpid");

    public static readonly IdentifierTypeListingsItems Upc = new("upc");

    public static readonly IdentifierTypeListingsItems Isbn = new("isbn");

    public static readonly IdentifierTypeListingsItems Ean = new("ean");

    public static readonly IdentifierTypeListingsItems ItemId = new("itemId");

    public static readonly IdentifierTypeListingsItems Condition = new("condition");

    public TResult Match<TResult>(Func<TResult> onProductName,
        Func<TResult> onSku,
        Func<TResult> onGtin,
        Func<TResult> onWpid,
        Func<TResult> onUpc,
        Func<TResult> onIsbn,
        Func<TResult> onEan,
        Func<TResult> onItemId,
        Func<TResult> onCondition,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == ProductName => onProductName(),
            _ when this == Sku => onSku(),
            _ when this == Gtin => onGtin(),
            _ when this == Wpid => onWpid(),
            _ when this == Upc => onUpc(),
            _ when this == Isbn => onIsbn(),
            _ when this == Ean => onEan(),
            _ when this == ItemId => onItemId(),
            _ when this == Condition => onCondition(),
            _ => otherwise(Value)
        };

    public void Match(Action onProductName,
        Action onSku,
        Action onGtin,
        Action onWpid,
        Action onUpc,
        Action onIsbn,
        Action onEan,
        Action onItemId,
        Action onCondition,
        Action<string> otherwise)
    {
        if (this == ProductName) onProductName();
        else if (this == Sku) onSku();
        else if (this == Gtin) onGtin();
        else if (this == Wpid) onWpid();
        else if (this == Upc) onUpc();
        else if (this == Isbn) onIsbn();
        else if (this == Ean) onEan();
        else if (this == ItemId) onItemId();
        else if (this == Condition) onCondition();
        else otherwise(Value);
    }
}
