using System;
using System.Collections.Generic;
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
using WalmartApIs.Requests.ProductFees;

namespace WalmartApIs.Api;

/// <summary>
/// Estimate Walmart Marketplace fees for seller items.
/// </summary>
public sealed class ProductFees
{
    private readonly RawClient _rawClient;
    private readonly Server _server;
    private readonly AuthSchemes _auth;

    internal ProductFees(RawClient rawClient, Server server, AuthSchemes auth)
    {
        _rawClient = rawClient;
        _server = server;
        _auth = auth;
    }

    /// <summary>
    /// Estimate fees for an item by Walmart Item ID
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetMyFeesEstimateResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetMyFeesEstimateForItemError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns the estimated fees for an item identified by Walmart Item ID, based on the pricing and fulfillment information provided in the request.
    /// </remarks>
    public Task<GetMyFeesEstimateResponse> GetMyFeesEstimateForItem(GetMyFeesEstimateForItemRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/products/fees/v4/items/{WalmartItemId}/feesEstimate"),
            [new TemplateParam("WalmartItemId", request.WalmartItemId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<GetMyFeesEstimateResponse>(),
            GetMyFeesEstimateForItemError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Estimate fees for an item by Walmart Item ID
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetMyFeesEstimateResponse"/> of <see cref="GetMyFeesEstimateForItemError"/> instance.</returns>
    /// <remarks>
    /// Returns the estimated fees for an item identified by Walmart Item ID, based on the pricing and fulfillment information provided in the request.
    /// </remarks>
    public Task<ApiResult<GetMyFeesEstimateResponse, GetMyFeesEstimateForItemError>> GetMyFeesEstimateForItemAsResult(GetMyFeesEstimateForItemRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/products/fees/v4/items/{WalmartItemId}/feesEstimate"),
            [new TemplateParam("WalmartItemId", request.WalmartItemId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<GetMyFeesEstimateResponse>(),
            GetMyFeesEstimateForItemError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Estimate fees for a single item by seller SKU
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetMyFeesEstimateResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetMyFeesEstimateForSkuError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns the estimated fees for a seller listing identified by seller SKU using the pricing and fulfillment information provided in the request.
    /// </remarks>
    public Task<GetMyFeesEstimateResponse> GetMyFeesEstimateForSku(GetMyFeesEstimateForSkuRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/products/fees/v4/listings/{SellerSKU}/feesEstimate"),
            [new TemplateParam("SellerSKU", request.SellerSku)],
            [new Param("MarketplaceId", request.MarketplaceId)],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<GetMyFeesEstimateResponse>(),
            GetMyFeesEstimateForSkuError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Estimate fees for a single item by seller SKU
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetMyFeesEstimateResponse"/> of <see cref="GetMyFeesEstimateForSkuError"/> instance.</returns>
    /// <remarks>
    /// Returns the estimated fees for a seller listing identified by seller SKU using the pricing and fulfillment information provided in the request.
    /// </remarks>
    public Task<ApiResult<GetMyFeesEstimateResponse, GetMyFeesEstimateForSkuError>> GetMyFeesEstimateForSkuAsResult(GetMyFeesEstimateForSkuRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/products/fees/v4/listings/{SellerSKU}/feesEstimate"),
            [new TemplateParam("SellerSKU", request.SellerSku)],
            [new Param("MarketplaceId", request.MarketplaceId)],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<GetMyFeesEstimateResponse>(),
            GetMyFeesEstimateForSkuError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Estimate fees for multiple items
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="IReadOnlyList{T}"/> of <see cref="FeesEstimateResult"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetMyFeesEstimatesError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns estimated Walmart fees for multiple items identified by Walmart Item ID or seller SKU.
    /// </remarks>
    public Task<IReadOnlyList<FeesEstimateResult>> GetMyFeesEstimates(GetMyFeesEstimatesRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/products/fees/v4/feesEstimate"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<IReadOnlyList<FeesEstimateResult>>(),
            GetMyFeesEstimatesError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Estimate fees for multiple items
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="IReadOnlyList{T}"/> of <see cref="FeesEstimateResult"/> of <see cref="GetMyFeesEstimatesError"/> instance.</returns>
    /// <remarks>
    /// Returns estimated Walmart fees for multiple items identified by Walmart Item ID or seller SKU.
    /// </remarks>
    public Task<ApiResult<IReadOnlyList<FeesEstimateResult>, GetMyFeesEstimatesError>> GetMyFeesEstimatesAsResult(GetMyFeesEstimatesRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/products/fees/v4/feesEstimate"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<IReadOnlyList<FeesEstimateResult>>(),
            GetMyFeesEstimatesError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);
}
