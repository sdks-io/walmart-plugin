using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// The locale code constructed from an ISO 639 language code and an ISO 3166-1 alpha-2 country code separated by an underscore. Optional; defaults to <c>en_US</c>.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<LocaleCode>))]
public sealed class LocaleCode : OpenStringEnum<LocaleCode>
{
    private LocaleCode(string value) : base(value)
    {
    }

    public static readonly LocaleCode EnUs = new("en_US");

    public static readonly LocaleCode EsMx = new("es_MX");

    public static readonly LocaleCode EsCl = new("es_CL");

    public static readonly LocaleCode EnCa = new("en_CA");

    public TResult Match<TResult>(Func<TResult> onEnUs,
        Func<TResult> onEsMx,
        Func<TResult> onEsCl,
        Func<TResult> onEnCa,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == EnUs => onEnUs(),
            _ when this == EsMx => onEsMx(),
            _ when this == EsCl => onEsCl(),
            _ when this == EnCa => onEnCa(),
            _ => otherwise(Value)
        };

    public void Match(Action onEnUs, Action onEsMx, Action onEsCl, Action onEnCa, Action<string> otherwise)
    {
        if (this == EnUs) onEnUs();
        else if (this == EsMx) onEsMx();
        else if (this == EsCl) onEsCl();
        else if (this == EnCa) onEnCa();
        else otherwise(Value);
    }
}
