using System;
using System.Diagnostics.CodeAnalysis;
using System.Threading.Tasks;
using WalmartApIs.Core.ErrorResponse;
using WalmartApIs.Core.Models;
using WalmartApIs.Models;

namespace WalmartApIs.Errors;

public sealed class UpdateShippingTemplateError : ApiError
{
    private readonly Optional<ErrorListShippingManagement> _errorListShippingManagementValue;

    private UpdateShippingTemplateError(Optional<ErrorListShippingManagement> errorListShippingManagementValue,
        Optional<RawError> fallback) : base(fallback)
    {
        _errorListShippingManagementValue = errorListShippingManagementValue;
    }

    private static UpdateShippingTemplateError AsErrorListShippingManagement(ErrorListShippingManagement value) =>
        new(Optional<ErrorListShippingManagement>.Some(value), default);

    private static UpdateShippingTemplateError AsFallback(RawError value) =>
        new(default, Optional<RawError>.Some(value));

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
            _ => throw new InvalidOperationException($"{nameof(UpdateShippingTemplateError)} holds no value.")
        };

    public void Match(Action<ErrorListShippingManagement> onErrorListShippingManagement, Action<RawError> otherwise)
    {
        if (TryGetErrorListShippingManagement(out var errorListShippingManagementValue)) onErrorListShippingManagement(
            errorListShippingManagementValue);
        else if (TryGetRawError(out var fallback)) otherwise(fallback);
        else throw new InvalidOperationException($"{nameof(UpdateShippingTemplateError)} holds no value.");
    }

    private static Task<UpdateShippingTemplateError> Create(FailedResponse response) =>
        response.StatusCode switch
        {
            400 or 401 or 403 or 404 or 429 or 500 => response.Json<ErrorListShippingManagement>().As(
                AsErrorListShippingManagement),
            _ => response.RawBody().As(AsFallback)
        };

    internal static ApiErrorResponse<UpdateShippingTemplateError> Response { get; } = new(Create);
}
