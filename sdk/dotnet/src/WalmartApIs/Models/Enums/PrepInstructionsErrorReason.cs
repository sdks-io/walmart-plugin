using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// The reason a requested seller SKU or ASIN could not be resolved.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<PrepInstructionsErrorReason>))]
public sealed class PrepInstructionsErrorReason : OpenStringEnum<PrepInstructionsErrorReason>
{
    private PrepInstructionsErrorReason(string value) : base(value)
    {
    }

    public static readonly PrepInstructionsErrorReason DoesNotExist = new("DoesNotExist");

    public static readonly PrepInstructionsErrorReason InvalidAsin = new("InvalidASIN");

    public TResult Match<TResult>(Func<TResult> onDoesNotExist,
        Func<TResult> onInvalidAsin,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == DoesNotExist => onDoesNotExist(),
            _ when this == InvalidAsin => onInvalidAsin(),
            _ => otherwise(Value)
        };

    public void Match(Action onDoesNotExist, Action onInvalidAsin, Action<string> otherwise)
    {
        if (this == DoesNotExist) onDoesNotExist();
        else if (this == InvalidAsin) onInvalidAsin();
        else otherwise(Value);
    }
}
