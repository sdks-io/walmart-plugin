using System;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.Threading.Tasks;
using WalmartApIs.Core.ErrorResponse;
using WalmartApIs.Core.Models;
using WalmartApIs.Models;

namespace WalmartApIs.Errors;

public sealed class GetBuyboxOfferExpectedPriceBatchError : ApiError
{
    private readonly Optional<IReadOnlyList<ErrorCatalogItems>> _listOfErrorCatalogItemsValue;

    private GetBuyboxOfferExpectedPriceBatchError(Optional<IReadOnlyList<ErrorCatalogItems>> listOfErrorCatalogItemsValue,
        Optional<RawError> fallback) : base(fallback)
    {
        _listOfErrorCatalogItemsValue = listOfErrorCatalogItemsValue;
    }

    private static GetBuyboxOfferExpectedPriceBatchError AsListOfErrorCatalogItems(IReadOnlyList<ErrorCatalogItems> value) =>
        new(Optional<IReadOnlyList<ErrorCatalogItems>>.Some(value), default);

    private static GetBuyboxOfferExpectedPriceBatchError AsFallback(RawError value) =>
        new(default, Optional<RawError>.Some(value));

    public bool TryGetListOfErrorCatalogItems([NotNullWhen(true)] out IReadOnlyList<ErrorCatalogItems>? value) =>
        _listOfErrorCatalogItemsValue.TryGetValue(out value);

    public TResult Match<TResult>(Func<IReadOnlyList<ErrorCatalogItems>, TResult> onListOfErrorCatalogItems,
        Func<RawError, TResult> otherwise) =>
        this switch
        {
            _ when TryGetListOfErrorCatalogItems(out var listOfErrorCatalogItemsValue) => onListOfErrorCatalogItems(
                listOfErrorCatalogItemsValue),
            _ when TryGetRawError(out var fallback) => otherwise(fallback),
            _ => throw new InvalidOperationException($"{nameof(GetBuyboxOfferExpectedPriceBatchError)} holds no value.")
        };

    public void Match(Action<IReadOnlyList<ErrorCatalogItems>> onListOfErrorCatalogItems, Action<RawError> otherwise)
    {
        if (TryGetListOfErrorCatalogItems(out var listOfErrorCatalogItemsValue)) onListOfErrorCatalogItems(
            listOfErrorCatalogItemsValue);
        else if (TryGetRawError(out var fallback)) otherwise(fallback);
        else throw new InvalidOperationException($"{nameof(GetBuyboxOfferExpectedPriceBatchError)} holds no value.");
    }

    private static Task<GetBuyboxOfferExpectedPriceBatchError> Create(FailedResponse response) =>
        response.StatusCode switch
        {
            400 or 403 or 404 or 429 or 500 => response.Json<IReadOnlyList<ErrorCatalogItems>>().As(
                AsListOfErrorCatalogItems),
            _ => response.RawBody().As(AsFallback)
        };

    internal static ApiErrorResponse<GetBuyboxOfferExpectedPriceBatchError> Response { get; } = new(Create);
}
