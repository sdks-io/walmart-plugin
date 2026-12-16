using System;
using System.Diagnostics.CodeAnalysis;
using System.Threading.Tasks;
using WalmartApIs.Core.ErrorResponse;
using WalmartApIs.Core.Models;
using WalmartApIs.Models;

namespace WalmartApIs.Errors;

public sealed class ListPlacementOptionsError : ApiError
{
    private readonly Optional<CommonErrorListFulfillmentInboundPlans> _commonErrorListFulfillmentInboundPlansValue;

    private ListPlacementOptionsError(Optional<CommonErrorListFulfillmentInboundPlans> commonErrorListFulfillmentInboundPlansValue,
        Optional<RawError> fallback) : base(fallback)
    {
        _commonErrorListFulfillmentInboundPlansValue = commonErrorListFulfillmentInboundPlansValue;
    }

    private static ListPlacementOptionsError AsCommonErrorListFulfillmentInboundPlans(CommonErrorListFulfillmentInboundPlans value) =>
        new(Optional<CommonErrorListFulfillmentInboundPlans>.Some(value), default);

    private static ListPlacementOptionsError AsFallback(RawError value) => new(default, Optional<RawError>.Some(value));

    public bool TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value) =>
        _commonErrorListFulfillmentInboundPlansValue.TryGetValue(out value);

    public TResult Match<TResult>(Func<CommonErrorListFulfillmentInboundPlans, TResult> onCommonErrorListFulfillmentInboundPlans,
        Func<RawError, TResult> otherwise) =>
        this switch
        {
            _ when TryGetCommonErrorListFulfillmentInboundPlans(
                out var commonErrorListFulfillmentInboundPlansValue) => onCommonErrorListFulfillmentInboundPlans(
                commonErrorListFulfillmentInboundPlansValue),
            _ when TryGetRawError(out var fallback) => otherwise(fallback),
            _ => throw new InvalidOperationException($"{nameof(ListPlacementOptionsError)} holds no value.")
        };

    public void Match(Action<CommonErrorListFulfillmentInboundPlans> onCommonErrorListFulfillmentInboundPlans,
        Action<RawError> otherwise)
    {
        if (TryGetCommonErrorListFulfillmentInboundPlans(
            out var commonErrorListFulfillmentInboundPlansValue)) onCommonErrorListFulfillmentInboundPlans(
            commonErrorListFulfillmentInboundPlansValue);
        else if (TryGetRawError(out var fallback)) otherwise(fallback);
        else throw new InvalidOperationException($"{nameof(ListPlacementOptionsError)} holds no value.");
    }

    private static Task<ListPlacementOptionsError> Create(FailedResponse response) =>
        response.StatusCode switch
        {
            400 or 403 or 404 or 429 or 500 => response.Json<CommonErrorListFulfillmentInboundPlans>().As(
                AsCommonErrorListFulfillmentInboundPlans),
            _ => response.RawBody().As(AsFallback)
        };

    internal static ApiErrorResponse<ListPlacementOptionsError> Response { get; } = new(Create);
}
