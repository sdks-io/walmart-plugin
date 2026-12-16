using System;
using System.Collections.Generic;
using System.Net.Http;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using WalmartApIs.Core;
using WalmartApIs.Core.Exceptions;
using WalmartApIs.Core.Models;
using WalmartApIs.Core.Request;
using WalmartApIs.Core.Response;
using WalmartApIs.Errors;
using WalmartApIs.Requests.Solicitations;

namespace WalmartApIs.Api;

public sealed class Solicitations
{
    private readonly RawClient _rawClient;
    private readonly Server _server;
    private readonly AuthSchemes _auth;

    internal Solicitations(RawClient rawClient, Server server, AuthSchemes auth)
    {
        _rawClient = rawClient;
        _server = server;
        _auth = auth;
    }

    /// <summary>
    /// Send a product review and seller feedback solicitation for an order
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="CreateProductReviewAndSellerFeedbackSolicitationError"/> when the server returns an error response.</exception>
    public Task<IReadOnlyDictionary<string, JsonElement>> CreateProductReviewAndSellerFeedbackSolicitation(CreateProductReviewAndSellerFeedbackSolicitationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/solicitations/v4/orders/{sp-apiOrderId}/solicitations/productReviewAndSellerFeedback"),
            [new TemplateParam("sp-apiOrderId", request.SpApiOrderId)],
            [new Param("marketplaceIds", request.MarketplaceIds)],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            EmptyBody.Instance,
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            CreateProductReviewAndSellerFeedbackSolicitationError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Send a product review and seller feedback solicitation for an order
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> of <see cref="CreateProductReviewAndSellerFeedbackSolicitationError"/> instance.</returns>
    public Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, CreateProductReviewAndSellerFeedbackSolicitationError>> CreateProductReviewAndSellerFeedbackSolicitationAsResult(CreateProductReviewAndSellerFeedbackSolicitationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/solicitations/v4/orders/{sp-apiOrderId}/solicitations/productReviewAndSellerFeedback"),
            [new TemplateParam("sp-apiOrderId", request.SpApiOrderId)],
            [new Param("marketplaceIds", request.MarketplaceIds)],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            EmptyBody.Instance,
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            CreateProductReviewAndSellerFeedbackSolicitationError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get the available solicitation types for an order
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetSolicitationActionsForOrderError"/> when the server returns an error response.</exception>
    public Task<IReadOnlyDictionary<string, JsonElement>> GetSolicitationActionsForOrder(GetSolicitationActionsForOrderRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/solicitations/v4/orders/{sp-apiOrderId}"),
            [new TemplateParam("sp-apiOrderId", request.SpApiOrderId)],
            [new Param("marketplaceIds", request.MarketplaceIds)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            GetSolicitationActionsForOrderError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get the available solicitation types for an order
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> of <see cref="GetSolicitationActionsForOrderError"/> instance.</returns>
    public Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, GetSolicitationActionsForOrderError>> GetSolicitationActionsForOrderAsResult(GetSolicitationActionsForOrderRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/solicitations/v4/orders/{sp-apiOrderId}"),
            [new TemplateParam("sp-apiOrderId", request.SpApiOrderId)],
            [new Param("marketplaceIds", request.MarketplaceIds)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            GetSolicitationActionsForOrderError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);
}
