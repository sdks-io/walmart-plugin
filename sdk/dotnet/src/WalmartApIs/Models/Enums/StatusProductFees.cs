using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// Outcome of the fee estimate.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<StatusProductFees>))]
public sealed class StatusProductFees : OpenStringEnum<StatusProductFees>
{
    private StatusProductFees(string value) : base(value)
    {
    }

    public static readonly StatusProductFees Success = new("Success");

    public static readonly StatusProductFees ClientError = new("ClientError");

    public static readonly StatusProductFees ServiceError = new("ServiceError");

    public TResult Match<TResult>(Func<TResult> onSuccess,
        Func<TResult> onClientError,
        Func<TResult> onServiceError,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == Success => onSuccess(),
            _ when this == ClientError => onClientError(),
            _ when this == ServiceError => onServiceError(),
            _ => otherwise(Value)
        };

    public void Match(Action onSuccess, Action onClientError, Action onServiceError, Action<string> otherwise)
    {
        if (this == Success) onSuccess();
        else if (this == ClientError) onClientError();
        else if (this == ServiceError) onServiceError();
        else otherwise(Value);
    }
}
