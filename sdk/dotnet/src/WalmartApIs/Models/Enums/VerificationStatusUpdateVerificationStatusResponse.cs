using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// Result of the buyer identity or age verification.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<VerificationStatusUpdateVerificationStatusResponse>))]
public sealed class VerificationStatusUpdateVerificationStatusResponse : OpenStringEnum<VerificationStatusUpdateVerificationStatusResponse>
{
    private VerificationStatusUpdateVerificationStatusResponse(string value) : base(value)
    {
    }

    public static readonly VerificationStatusUpdateVerificationStatusResponse Approved = new("APPROVED");

    public static readonly VerificationStatusUpdateVerificationStatusResponse Rejected = new("REJECTED");

    public TResult Match<TResult>(Func<TResult> onApproved,
        Func<TResult> onRejected,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == Approved => onApproved(),
            _ when this == Rejected => onRejected(),
            _ => otherwise(Value)
        };

    public void Match(Action onApproved, Action onRejected, Action<string> otherwise)
    {
        if (this == Approved) onApproved();
        else if (this == Rejected) onRejected();
        else otherwise(Value);
    }
}
