using System;
using System.Net.Http;
using System.Threading;
using System.Threading.Tasks;
using WalmartApIs.Core;
using WalmartApIs.Core.Exceptions;
using WalmartApIs.Core.Models;
using WalmartApIs.Core.Request;
using WalmartApIs.Core.Response;
using WalmartApIs.Errors;
using WalmartApIs.Models;
using WalmartApIs.Requests.ProductPricing;

namespace WalmartApIs.Api;

/// <summary>
/// Retrieve seller pricing, offer, and competitive pricing information.
/// </summary>
public sealed class ProductPricing
{
    private readonly RawClient _rawClient;
    private readonly Server _server;
    private readonly AuthSchemes _auth;

    internal ProductPricing(RawClient rawClient, Server server, AuthSchemes auth)
    {
        _rawClient = rawClient;
        _server = server;
        _auth = auth;
    }

    /// <summary>
    /// Get buybox offer expected prices
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetBuyboxOfferExpectedPriceBatchResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetBuyboxOfferExpectedPriceBatchError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// <b>Planned — not yet available in production.</b> Returns the Buybox Offer Expected Price (BOEP) for a batch of seller SKUs.
    /// </remarks>
    public Task<GetBuyboxOfferExpectedPriceBatchResponse> GetBuyboxOfferExpectedPriceBatch(GetBuyboxOfferExpectedPriceBatchOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/pricing/product-batches/offer/buybox-offer-expected-price"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<GetBuyboxOfferExpectedPriceBatchResponse>(),
            GetBuyboxOfferExpectedPriceBatchError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get buybox offer expected prices
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetBuyboxOfferExpectedPriceBatchResponse"/> of <see cref="GetBuyboxOfferExpectedPriceBatchError"/> instance.</returns>
    /// <remarks>
    /// <b>Planned — not yet available in production.</b> Returns the Buybox Offer Expected Price (BOEP) for a batch of seller SKUs.
    /// </remarks>
    public Task<ApiResult<GetBuyboxOfferExpectedPriceBatchResponse, GetBuyboxOfferExpectedPriceBatchError>> GetBuyboxOfferExpectedPriceBatchAsResult(GetBuyboxOfferExpectedPriceBatchOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/pricing/product-batches/offer/buybox-offer-expected-price"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<GetBuyboxOfferExpectedPriceBatchResponse>(),
            GetBuyboxOfferExpectedPriceBatchError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get competitive pricing
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetPricingResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetCompetitivePricingError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns competitive pricing information for seller offer listings identified by seller SKU or Walmart Item ID.
    /// </remarks>
    public Task<GetPricingResponse> GetCompetitivePricing(GetCompetitivePricingRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/pricing/products/competitive-price"),
            [],
            [
                new Param("ItemType", request.ItemType),
                new Param("Skus", request.Skus, SerializationFormat.Csv),
                new Param("walmartItemIds", request.WalmartItemIds, SerializationFormat.Csv),
                new Param("CustomerType", request.CustomerType),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetPricingResponse>(),
            GetCompetitivePricingError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get competitive pricing
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetPricingResponse"/> of <see cref="GetCompetitivePricingError"/> instance.</returns>
    /// <remarks>
    /// Returns competitive pricing information for seller offer listings identified by seller SKU or Walmart Item ID.
    /// </remarks>
    public Task<ApiResult<GetPricingResponse, GetCompetitivePricingError>> GetCompetitivePricingAsResult(GetCompetitivePricingRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/pricing/products/competitive-price"),
            [],
            [
                new Param("ItemType", request.ItemType),
                new Param("Skus", request.Skus, SerializationFormat.Csv),
                new Param("walmartItemIds", request.WalmartItemIds, SerializationFormat.Csv),
                new Param("CustomerType", request.CustomerType),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetPricingResponse>(),
            GetCompetitivePricingError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get competitive summaries
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="CompetitiveSummaryBatchResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetCompetitiveSummaryError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// <b>Planned — not yet available in production.</b> Returns competitive summary information, including featured buying options and lowest-priced offers, for a batch of Walmart Item IDs.
    /// </remarks>
    public Task<CompetitiveSummaryBatchResponse> GetCompetitiveSummary(GetCompetitiveSummaryRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/pricing/product-batches/items/competitive-summary"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<CompetitiveSummaryBatchResponse>(),
            GetCompetitiveSummaryError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get competitive summaries
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="CompetitiveSummaryBatchResponse"/> of <see cref="GetCompetitiveSummaryError"/> instance.</returns>
    /// <remarks>
    /// <b>Planned — not yet available in production.</b> Returns competitive summary information, including featured buying options and lowest-priced offers, for a batch of Walmart Item IDs.
    /// </remarks>
    public Task<ApiResult<CompetitiveSummaryBatchResponse, GetCompetitiveSummaryError>> GetCompetitiveSummaryAsResult(GetCompetitiveSummaryRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/pricing/product-batches/items/competitive-summary"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<CompetitiveSummaryBatchResponse>(),
            GetCompetitiveSummaryError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get item offers
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetOffersResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetItemOffersError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns the lowest-priced offers for a Walmart item with the specified item condition.
    /// </remarks>
    public Task<GetOffersResponse> GetItemOffers(GetItemOffersRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/pricing/products/items/{item-id}/offers"),
            [new TemplateParam("item-id", request.ItemId)],
            [new Param("ItemCondition", request.ItemCondition), new Param("CustomerType", request.CustomerType)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetOffersResponse>(),
            GetItemOffersError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get item offers
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetOffersResponse"/> of <see cref="GetItemOffersError"/> instance.</returns>
    /// <remarks>
    /// Returns the lowest-priced offers for a Walmart item with the specified item condition.
    /// </remarks>
    public Task<ApiResult<GetOffersResponse, GetItemOffersError>> GetItemOffersAsResult(GetItemOffersRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/pricing/products/items/{item-id}/offers"),
            [new TemplateParam("item-id", request.ItemId)],
            [new Param("ItemCondition", request.ItemCondition), new Param("CustomerType", request.CustomerType)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetOffersResponse>(),
            GetItemOffersError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get item offers in batch
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetItemOffersBatchResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetItemOffersBatchError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns offer information for up to 20 Walmart Item ID requests. Each response entry contains an HTTP status for its corresponding item request.
    /// </remarks>
    public Task<GetItemOffersBatchResponse> GetItemOffersBatch(GetItemOffersBatchOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/pricing/product-batches/item-offers"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<GetItemOffersBatchResponse>(),
            GetItemOffersBatchError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get item offers in batch
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetItemOffersBatchResponse"/> of <see cref="GetItemOffersBatchError"/> instance.</returns>
    /// <remarks>
    /// Returns offer information for up to 20 Walmart Item ID requests. Each response entry contains an HTTP status for its corresponding item request.
    /// </remarks>
    public Task<ApiResult<GetItemOffersBatchResponse, GetItemOffersBatchError>> GetItemOffersBatchAsResult(GetItemOffersBatchOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/pricing/product-batches/item-offers"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<GetItemOffersBatchResponse>(),
            GetItemOffersBatchError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get listing offers
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetOffersResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetListingOffersError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns the lowest-priced offers for a single SKU listing, based on SKU and item condition.
    /// </remarks>
    public Task<GetOffersResponse> GetListingOffers(GetListingOffersRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/pricing/products/listings/{seller-sku}/offers"),
            [new TemplateParam("seller-sku", request.SellerSku)],
            [new Param("ItemCondition", request.ItemCondition), new Param("CustomerType", request.CustomerType)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetOffersResponse>(),
            GetListingOffersError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get listing offers
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetOffersResponse"/> of <see cref="GetListingOffersError"/> instance.</returns>
    /// <remarks>
    /// Returns the lowest-priced offers for a single SKU listing, based on SKU and item condition.
    /// </remarks>
    public Task<ApiResult<GetOffersResponse, GetListingOffersError>> GetListingOffersAsResult(GetListingOffersRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/pricing/products/listings/{seller-sku}/offers"),
            [new TemplateParam("seller-sku", request.SellerSku)],
            [new Param("ItemCondition", request.ItemCondition), new Param("CustomerType", request.CustomerType)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetOffersResponse>(),
            GetListingOffersError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get listing offers in batch
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetListingOffersBatchResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetListingOffersBatchError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns offer information for up to 20 seller SKU requests. Each response entry contains an HTTP status for its corresponding seller SKU request.
    /// </remarks>
    public Task<GetListingOffersBatchResponse> GetListingOffersBatch(GetListingOffersBatchOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/pricing/product-batches/listing-offers"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<GetListingOffersBatchResponse>(),
            GetListingOffersBatchError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get listing offers in batch
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetListingOffersBatchResponse"/> of <see cref="GetListingOffersBatchError"/> instance.</returns>
    /// <remarks>
    /// Returns offer information for up to 20 seller SKU requests. Each response entry contains an HTTP status for its corresponding seller SKU request.
    /// </remarks>
    public Task<ApiResult<GetListingOffersBatchResponse, GetListingOffersBatchError>> GetListingOffersBatchAsResult(GetListingOffersBatchOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/pricing/product-batches/listing-offers"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<GetListingOffersBatchResponse>(),
            GetListingOffersBatchError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get pricing for seller listings
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetPricingResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetPricingError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns pricing information for the seller's listings, identified by seller SKU or Walmart Item ID.
    /// </remarks>
    public Task<GetPricingResponse> GetPricing(GetPricingRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/pricing/products/price"),
            [],
            [
                new Param("ItemType", request.ItemType),
                new Param("Skus", request.Skus, SerializationFormat.Csv),
                new Param("walmartItemIds", request.WalmartItemIds, SerializationFormat.Csv),
                new Param("ItemCondition", request.ItemCondition),
                new Param("OfferType", request.OfferType),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetPricingResponse>(),
            GetPricingError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get pricing for seller listings
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetPricingResponse"/> of <see cref="GetPricingError"/> instance.</returns>
    /// <remarks>
    /// Returns pricing information for the seller's listings, identified by seller SKU or Walmart Item ID.
    /// </remarks>
    public Task<ApiResult<GetPricingResponse, GetPricingError>> GetPricingAsResult(GetPricingRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/pricing/products/price"),
            [],
            [
                new Param("ItemType", request.ItemType),
                new Param("Skus", request.Skus, SerializationFormat.Csv),
                new Param("walmartItemIds", request.WalmartItemIds, SerializationFormat.Csv),
                new Param("ItemCondition", request.ItemCondition),
                new Param("OfferType", request.OfferType),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetPricingResponse>(),
            GetPricingError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);
}
