using System;
using System.Diagnostics.CodeAnalysis;
using System.Threading.Tasks;
using WalmartApIs.Core.ErrorResponse;
using WalmartApIs.Core.Models;
using WalmartApIs.Models;

namespace WalmartApIs.Errors;

public sealed class UpdateSupplySourceError : ApiError
{
    private readonly Optional<ErrorListShippingManagement> _errorListShippingManagementValue;

    private UpdateSupplySourceError(Optional<ErrorListShippingManagement> errorListShippingManagementValue,
        Optional<RawError> fallback) : base(fallback)
    {
        _errorListShippingManagementValue = errorListShippingManagementValue;
    }

    private static UpdateSupplySourceError AsErrorListShippingManagement(ErrorListShippingManagement value) =>
        new(Optional<ErrorListShippingManagement>.Some(value), default);

    private static UpdateSupplySourceError AsFallback(RawError value) => new(default, Optional<RawError>.Some(value));

    public bool TryGetErrorListShippingManagement([NotNullWhen(true)] out ErrorListShippingManagement? value) =>
        _errorListShippingManagementValue.TryGetValue(out value);

    public TResult Match<TResult>(Func<ErrorListShippingManagement, TResult> onErrorListShippingManagement,
        Func<RawError, TResult> otherwise) =>
        this switch
        {
            _ when TryGetErrorListShippingManagement(
                out var errorListShippingManagementValue) => onErrorListShippingManagement(
                errorListShippingManagementValue),
            _ when TryGetRawError(out var fallback) => otherwise(fallback),
            _ => throw new InvalidOperationException($"{nameof(UpdateSupplySourceError)} holds no value.")
        };

    public void Match(Action<ErrorListShippingManagement> onErrorListShippingManagement, Action<RawError> otherwise)
    {
        if (TryGetErrorListShippingManagement(out var errorListShippingManagementValue)) onErrorListShippingManagement(
            errorListShippingManagementValue);
        else if (TryGetRawError(out var fallback)) otherwise(fallback);
        else throw new InvalidOperationException($"{nameof(UpdateSupplySourceError)} holds no value.");
    }

    private static Task<UpdateSupplySourceError> Create(FailedResponse response) =>
        response.StatusCode switch
        {
            400 or 401 or 403 or 404 or 429 or 500 => response.Json<ErrorListShippingManagement>().As(
                AsErrorListShippingManagement),
            _ => response.RawBody().As(AsFallback)
        };

    internal static ApiErrorResponse<UpdateSupplySourceError> Response { get; } = new(Create);
}
