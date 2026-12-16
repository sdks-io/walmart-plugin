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
using WalmartApIs.Requests.SupplySourceApi;

namespace WalmartApIs.Api;

/// <summary>
/// CRUD operations for seller supply sources (fulfillment centers).
/// </summary>
public sealed class SupplySourceApi
{
    private readonly RawClient _rawClient;
    private readonly Server _server;
    private readonly AuthSchemes _auth;

    internal SupplySourceApi(RawClient rawClient, Server server, AuthSchemes auth)
    {
        _rawClient = rawClient;
        _server = server;
        _auth = auth;
    }

    /// <summary>
    /// Create a new supply source
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="CreateSupplySourceResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="CreateSupplySourceError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Creates a new supply source (fulfillment center). Returns only the
    /// <c>supplySourceId</c> and <c>supplySourceCode</c> of the newly created resource.
    /// </remarks>
    public Task<CreateSupplySourceResponse> CreateSupplySource(CreateSupplySourceOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping-configuration/supply-sources"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<CreateSupplySourceResponse>(),
            CreateSupplySourceError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Create a new supply source
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="CreateSupplySourceResponse"/> of <see cref="CreateSupplySourceError"/> instance.</returns>
    /// <remarks>
    /// Creates a new supply source (fulfillment center). Returns only the
    /// <c>supplySourceId</c> and <c>supplySourceCode</c> of the newly created resource.
    /// </remarks>
    public Task<ApiResult<CreateSupplySourceResponse, CreateSupplySourceError>> CreateSupplySourceAsResult(CreateSupplySourceOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping-configuration/supply-sources"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<CreateSupplySourceResponse>(),
            CreateSupplySourceError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get a single supply source by ID
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="SupplySource"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetSupplySourceError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns the supply source (fulfillment center) identified by
    /// <c>supplySourceId</c>.
    /// </remarks>
    public Task<SupplySource> GetSupplySource(GetSupplySourceRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping-configuration/supply-sources/{supply-source-id}"),
            [new TemplateParam("supply-source-id", request.SupplySourceId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<SupplySource>(),
            GetSupplySourceError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get a single supply source by ID
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="SupplySource"/> of <see cref="GetSupplySourceError"/> instance.</returns>
    /// <remarks>
    /// Returns the supply source (fulfillment center) identified by
    /// <c>supplySourceId</c>.
    /// </remarks>
    public Task<ApiResult<SupplySource, GetSupplySourceError>> GetSupplySourceAsResult(GetSupplySourceRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping-configuration/supply-sources/{supply-source-id}"),
            [new TemplateParam("supply-source-id", request.SupplySourceId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<SupplySource>(),
            GetSupplySourceError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// List all supply sources for the seller
    /// </summary>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="IReadOnlyList{T}"/> of <see cref="SupplySource"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListSupplySourcesError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns every supply source (fulfillment center) registered to the
    /// seller (the V4 equivalent of V3's <c>getAllFulfillmentCenters</c>).
    /// <para>
    /// No pagination today. Planned enhancements for this operation,
    /// including pagination, are tracked and documented in the
    /// <see href="https://confluence.walmart.com/spaces/MTMKTP/pages/3700253502/Shipping+Settings+APIs+-+V4+Integration">Shipping Settings APIs - V4 Integration</see>
    /// reference doc.
    /// </para>
    /// </remarks>
    public Task<IReadOnlyList<SupplySource>> ListSupplySources(RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping-configuration/supply-sources"),
            [],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<IReadOnlyList<SupplySource>>(),
            ListSupplySourcesError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// List all supply sources for the seller
    /// </summary>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="IReadOnlyList{T}"/> of <see cref="SupplySource"/> of <see cref="ListSupplySourcesError"/> instance.</returns>
    /// <remarks>
    /// Returns every supply source (fulfillment center) registered to the
    /// seller (the V4 equivalent of V3's <c>getAllFulfillmentCenters</c>).
    /// <para>
    /// No pagination today. Planned enhancements for this operation,
    /// including pagination, are tracked and documented in the
    /// <see href="https://confluence.walmart.com/spaces/MTMKTP/pages/3700253502/Shipping+Settings+APIs+-+V4+Integration">Shipping Settings APIs - V4 Integration</see>
    /// reference doc.
    /// </para>
    /// </remarks>
    public Task<ApiResult<IReadOnlyList<SupplySource>, ListSupplySourcesError>> ListSupplySourcesAsResult(RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping-configuration/supply-sources"),
            [],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<IReadOnlyList<SupplySource>>(),
            ListSupplySourcesError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Update a supply source
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="UpdateSupplySourceError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Updates the supply source (fulfillment center) identified by
    /// <c>supplySourceId</c>. Returns 204 on success with no body. On error,
    /// returns the standard error envelope.
    /// </remarks>
    public Task UpdateSupplySource(UpdateSupplySourceOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping-configuration/supply-sources/{supply-source-id}"),
            [new TemplateParam("supply-source-id", request.SupplySourceId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            VoidResponse.Instance,
            UpdateSupplySourceError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Update a supply source
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="VoidResponse"/> of <see cref="UpdateSupplySourceError"/> instance.</returns>
    /// <remarks>
    /// Updates the supply source (fulfillment center) identified by
    /// <c>supplySourceId</c>. Returns 204 on success with no body. On error,
    /// returns the standard error envelope.
    /// </remarks>
    public Task<ApiResult<VoidResponse, UpdateSupplySourceError>> UpdateSupplySourceAsResult(UpdateSupplySourceOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping-configuration/supply-sources/{supply-source-id}"),
            [new TemplateParam("supply-source-id", request.SupplySourceId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            VoidResponse.Instance,
            UpdateSupplySourceError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Activate or deactivate a supply source
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="UpdateSupplySourceStatusError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Sets the status of the supply source (fulfillment center) identified by
    /// <c>supply-source-id</c> without the caller resubmitting its other settings.
    /// Returns 204 on success with no body.
    /// <para>
    /// The seller is the authenticated one; a supply source that does not
    /// belong to it is reported as 404, and nothing is written.
    /// </para>
    /// <para>
    /// The upstream has no status-only write and no conditional write: the
    /// current supply source is read and written back with only its status
    /// changed, so an update made to it between the two can be overwritten.
    /// </para>
    /// </remarks>
    public Task UpdateSupplySourceStatus(UpdateSupplySourceStatusOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/shipping-configuration/supply-sources/{supply-source-id}/status"),
            [new TemplateParam("supply-source-id", request.SupplySourceId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            VoidResponse.Instance,
            UpdateSupplySourceStatusError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Activate or deactivate a supply source
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="VoidResponse"/> of <see cref="UpdateSupplySourceStatusError"/> instance.</returns>
    /// <remarks>
    /// Sets the status of the supply source (fulfillment center) identified by
    /// <c>supply-source-id</c> without the caller resubmitting its other settings.
    /// Returns 204 on success with no body.
    /// <para>
    /// The seller is the authenticated one; a supply source that does not
    /// belong to it is reported as 404, and nothing is written.
    /// </para>
    /// <para>
    /// The upstream has no status-only write and no conditional write: the
    /// current supply source is read and written back with only its status
    /// changed, so an update made to it between the two can be overwritten.
    /// </para>
    /// </remarks>
    public Task<ApiResult<VoidResponse, UpdateSupplySourceStatusError>> UpdateSupplySourceStatusAsResult(UpdateSupplySourceStatusOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/shipping-configuration/supply-sources/{supply-source-id}/status"),
            [new TemplateParam("supply-source-id", request.SupplySourceId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            VoidResponse.Instance,
            UpdateSupplySourceStatusError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);
}
