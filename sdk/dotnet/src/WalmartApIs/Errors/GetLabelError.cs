using System;
using System.Diagnostics.CodeAnalysis;
using System.Threading.Tasks;
using WalmartApIs.Core.ErrorResponse;
using WalmartApIs.Core.Models;
using WalmartApIs.Models;

namespace WalmartApIs.Errors;

public sealed class GetLabelError : ApiError
{
    private readonly Optional<ErrorList> _errorListValue;

    private GetLabelError(Optional<ErrorList> errorListValue, Optional<RawError> fallback) : base(fallback)
    {
        _errorListValue = errorListValue;
    }

    private static GetLabelError AsErrorList(ErrorList value) => new(Optional<ErrorList>.Some(value), default);

    private static GetLabelError AsFallback(RawError value) => new(default, Optional<RawError>.Some(value));

    public bool TryGetErrorList([NotNullWhen(true)] out ErrorList? value) => _errorListValue.TryGetValue(out value);

    public TResult Match<TResult>(Func<ErrorList, TResult> onErrorList, Func<RawError, TResult> otherwise) =>
        this switch
        {
            _ when TryGetErrorList(out var errorListValue) => onErrorList(errorListValue),
            _ when TryGetRawError(out var fallback) => otherwise(fallback),
            _ => throw new InvalidOperationException($"{nameof(GetLabelError)} holds no value.")
        };

    public void Match(Action<ErrorList> onErrorList, Action<RawError> otherwise)
    {
        if (TryGetErrorList(out var errorListValue)) onErrorList(errorListValue);
        else if (TryGetRawError(out var fallback)) otherwise(fallback);
        else throw new InvalidOperationException($"{nameof(GetLabelError)} holds no value.");
    }

    private static Task<GetLabelError> Create(FailedResponse response) =>
        response.StatusCode switch
        {
            400 or 403 or 404 or 429 or 500 => response.Json<ErrorList>().As(AsErrorList),
            _ => response.RawBody().As(AsFallback)
        };

    internal static ApiErrorResponse<GetLabelError> Response { get; } = new(Create);
}
