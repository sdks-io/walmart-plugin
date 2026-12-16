using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

[JsonConverter(typeof(StringEnumConverter<StatusPayoutStatusResponse>))]
public sealed class StatusPayoutStatusResponse : OpenStringEnum<StatusPayoutStatusResponse>
{
    private StatusPayoutStatusResponse(string value) : base(value)
    {
    }

    public static readonly StatusPayoutStatusResponse Pending = new("Pending");

    public static readonly StatusPayoutStatusResponse Processing = new("Processing");

    public static readonly StatusPayoutStatusResponse Completed = new("Completed");

    public static readonly StatusPayoutStatusResponse Failed = new("Failed");

    public static readonly StatusPayoutStatusResponse OnHold = new("OnHold");

    public TResult Match<TResult>(Func<TResult> onPending,
        Func<TResult> onProcessing,
        Func<TResult> onCompleted,
        Func<TResult> onFailed,
        Func<TResult> onOnHold,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == Pending => onPending(),
            _ when this == Processing => onProcessing(),
            _ when this == Completed => onCompleted(),
            _ when this == Failed => onFailed(),
            _ when this == OnHold => onOnHold(),
            _ => otherwise(Value)
        };

    public void Match(Action onPending,
        Action onProcessing,
        Action onCompleted,
        Action onFailed,
        Action onOnHold,
        Action<string> otherwise)
    {
        if (this == Pending) onPending();
        else if (this == Processing) onProcessing();
        else if (this == Completed) onCompleted();
        else if (this == Failed) onFailed();
        else if (this == OnHold) onOnHold();
        else otherwise(Value);
    }
}
