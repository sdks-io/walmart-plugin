using System;
using System.Diagnostics.CodeAnalysis;
using System.Threading.Tasks;
using WalmartApIs.Core.ErrorResponse;
using WalmartApIs.Core.Models;
using WalmartApIs.Models;

namespace WalmartApIs.Errors;

public sealed class ConfigureAutoPayoutError : ApiError
{
    private readonly Optional<ErrorList> _errorListValue;

    private ConfigureAutoPayoutError(Optional<ErrorList> errorListValue, Optional<RawError> fallback) : base(fallback)
    {
        _errorListValue = errorListValue;
    }

    private static ConfigureAutoPayoutError AsErrorList(ErrorList value) =>
        new(Optional<ErrorList>.Some(value), default);

    private static ConfigureAutoPayoutError AsFallback(RawError value) => new(default, Optional<RawError>.Some(value));

    public bool TryGetErrorList([NotNullWhen(true)] out ErrorList? value) => _errorListValue.TryGetValue(out value);

    public TResult Match<TResult>(Func<ErrorList, TResult> onErrorList, Func<RawError, TResult> otherwise) =>
        this switch
        {
            _ when TryGetErrorList(out var errorListValue) => onErrorList(errorListValue),
            _ when TryGetRawError(out var fallback) => otherwise(fallback),
            _ => throw new InvalidOperationException($"{nameof(ConfigureAutoPayoutError)} holds no value.")
        };

    public void Match(Action<ErrorList> onErrorList, Action<RawError> otherwise)
    {
        if (TryGetErrorList(out var errorListValue)) onErrorList(errorListValue);
        else if (TryGetRawError(out var fallback)) otherwise(fallback);
        else throw new InvalidOperationException($"{nameof(ConfigureAutoPayoutError)} holds no value.");
    }

    private static Task<ConfigureAutoPayoutError> Create(FailedResponse response) =>
        response.StatusCode switch
        {
            400 or 401 or 500 or 501 => response.Json<ErrorList>().As(AsErrorList),
            _ => response.RawBody().As(AsFallback)
        };

    internal static ApiErrorResponse<ConfigureAutoPayoutError> Response { get; } = new(Create);
}
