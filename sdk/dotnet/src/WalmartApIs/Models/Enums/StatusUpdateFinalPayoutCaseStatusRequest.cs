using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

[JsonConverter(typeof(StringEnumConverter<StatusUpdateFinalPayoutCaseStatusRequest>))]
public sealed class StatusUpdateFinalPayoutCaseStatusRequest : OpenStringEnum<StatusUpdateFinalPayoutCaseStatusRequest>
{
    private StatusUpdateFinalPayoutCaseStatusRequest(string value) : base(value)
    {
    }

    public static readonly StatusUpdateFinalPayoutCaseStatusRequest Resolved = new("Resolved");

    public static readonly StatusUpdateFinalPayoutCaseStatusRequest Closed = new("Closed");

    public TResult Match<TResult>(Func<TResult> onResolved, Func<TResult> onClosed, Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == Resolved => onResolved(),
            _ when this == Closed => onClosed(),
            _ => otherwise(Value)
        };

    public void Match(Action onResolved, Action onClosed, Action<string> otherwise)
    {
        if (this == Resolved) onResolved();
        else if (this == Closed) onClosed();
        else otherwise(Value);
    }
}
