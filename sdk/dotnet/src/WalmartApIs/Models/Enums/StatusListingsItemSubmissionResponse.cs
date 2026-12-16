using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// Status of the submitted request.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<StatusListingsItemSubmissionResponse>))]
public sealed class StatusListingsItemSubmissionResponse : OpenStringEnum<StatusListingsItemSubmissionResponse>
{
    private StatusListingsItemSubmissionResponse(string value) : base(value)
    {
    }

    public static readonly StatusListingsItemSubmissionResponse Accepted = new("ACCEPTED");

    public static readonly StatusListingsItemSubmissionResponse Invalid = new("INVALID");

    public TResult Match<TResult>(Func<TResult> onAccepted, Func<TResult> onInvalid, Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == Accepted => onAccepted(),
            _ when this == Invalid => onInvalid(),
            _ => otherwise(Value)
        };

    public void Match(Action onAccepted, Action onInvalid, Action<string> otherwise)
    {
        if (this == Accepted) onAccepted();
        else if (this == Invalid) onInvalid();
        else otherwise(Value);
    }
}
