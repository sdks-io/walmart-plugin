using System;
using System.Net.Http;
using System.Threading;
using System.Threading.Tasks;
using WalmartApIs.Core;
using WalmartApIs.Core.Authentication;
using WalmartApIs.Core.Exceptions;
using WalmartApIs.Core.Models;
using WalmartApIs.Core.Request;
using WalmartApIs.Core.Response;
using WalmartApIs.Errors;
using WalmartApIs.Models;
using WalmartApIs.Requests.ShippingTemplateApi;

namespace WalmartApIs.Api;

/// <summary>
/// Operations on seller shipping templates.
/// </summary>
public sealed class ShippingTemplateApi
{
    private readonly RawClient _rawClient;
    private readonly Server _server;
    private readonly AuthSchemes _auth;

    internal ShippingTemplateApi(RawClient rawClient, Server server, AuthSchemes auth)
    {
        _rawClient = rawClient;
        _server = server;
        _auth = auth;
    }

    /// <summary>
    /// Create a new shipping template
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ShippingTemplate"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="CreateShippingTemplateError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Creates a new shipping template for the seller and returns the
    /// created template, including its generated <c>shippingTemplateId</c>.
    /// <c>type: DEFAULT</c> is rejected with 400 -- DEFAULT templates are
    /// system-created, not seller-created.
    /// </remarks>
    public Task<ShippingTemplate> CreateShippingTemplate(CreateShippingTemplateOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping-configuration/shipping-templates"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<ShippingTemplate>(),
            CreateShippingTemplateError.Response,
            _auth.SellerAuth.ForScopes("seller-api:fulfillment:write"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Create a new shipping template
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ShippingTemplate"/> of <see cref="CreateShippingTemplateError"/> instance.</returns>
    /// <remarks>
    /// Creates a new shipping template for the seller and returns the
    /// created template, including its generated <c>shippingTemplateId</c>.
    /// <c>type: DEFAULT</c> is rejected with 400 -- DEFAULT templates are
    /// system-created, not seller-created.
    /// </remarks>
    public Task<ApiResult<ShippingTemplate, CreateShippingTemplateError>> CreateShippingTemplateAsResult(CreateShippingTemplateOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping-configuration/shipping-templates"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<ShippingTemplate>(),
            CreateShippingTemplateError.Response,
            _auth.SellerAuth.ForScopes("seller-api:fulfillment:write"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Delete a shipping template
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="DeleteShippingTemplateError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Deletes the shipping template identified by <c>shipping-template-id</c>.
    /// Returns 204 on success with no body. AFS echoes the deleted <c>id</c>;
    /// the facade drops it. On error, returns the standard error envelope.
    /// </remarks>
    public Task DeleteShippingTemplate(DeleteShippingTemplateRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}"),
            [new TemplateParam("shipping-template-id", request.ShippingTemplateId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Delete,
            EmptyBody.Instance,
            VoidResponse.Instance,
            DeleteShippingTemplateError.Response,
            _auth.SellerAuth.ForScopes("seller-api:fulfillment:write"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Delete a shipping template
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="VoidResponse"/> of <see cref="DeleteShippingTemplateError"/> instance.</returns>
    /// <remarks>
    /// Deletes the shipping template identified by <c>shipping-template-id</c>.
    /// Returns 204 on success with no body. AFS echoes the deleted <c>id</c>;
    /// the facade drops it. On error, returns the standard error envelope.
    /// </remarks>
    public Task<ApiResult<VoidResponse, DeleteShippingTemplateError>> DeleteShippingTemplateAsResult(DeleteShippingTemplateRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}"),
            [new TemplateParam("shipping-template-id", request.ShippingTemplateId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Delete,
            EmptyBody.Instance,
            VoidResponse.Instance,
            DeleteShippingTemplateError.Response,
            _auth.SellerAuth.ForScopes("seller-api:fulfillment:write"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get a single shipping template by ID
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ShippingTemplate"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetShippingTemplateByIdError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns the shipping template identified by <c>shipping-template-id</c>.
    /// </remarks>
    public Task<ShippingTemplate> GetShippingTemplateById(GetShippingTemplateByIdRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}"),
            [new TemplateParam("shipping-template-id", request.ShippingTemplateId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ShippingTemplate>(),
            GetShippingTemplateByIdError.Response,
            _auth.SellerAuth.ForScopes("seller-api:fulfillment:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get a single shipping template by ID
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ShippingTemplate"/> of <see cref="GetShippingTemplateByIdError"/> instance.</returns>
    /// <remarks>
    /// Returns the shipping template identified by <c>shipping-template-id</c>.
    /// </remarks>
    public Task<ApiResult<ShippingTemplate, GetShippingTemplateByIdError>> GetShippingTemplateByIdAsResult(GetShippingTemplateByIdRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}"),
            [new TemplateParam("shipping-template-id", request.ShippingTemplateId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ShippingTemplate>(),
            GetShippingTemplateByIdError.Response,
            _auth.SellerAuth.ForScopes("seller-api:fulfillment:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// List all shipping templates for the seller
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ListShippingTemplatesResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListShippingTemplatesError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns the shipping templates registered to the seller, one page at
    /// a time (V3 parity: <c>getAllShippingTemplates</c>).
    /// <para>
    /// Results use cursor pagination. Pass <c>payload.nextToken</c> from a
    /// response as the <c>nextToken</c> query parameter on the next request to
    /// fetch the following page. When <c>payload.nextToken</c> is absent, there
    /// are no more pages. Tokens are opaque to clients.
    /// </para>
    /// </remarks>
    public Task<ListShippingTemplatesResponse> ListShippingTemplates(ListShippingTemplatesRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping-configuration/shipping-templates"),
            [],
            [new Param("pageSize", request.PageSize), new Param("nextToken", request.NextToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListShippingTemplatesResponse>(),
            ListShippingTemplatesError.Response,
            _auth.SellerAuth.ForScopes("seller-api:fulfillment:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// List all shipping templates for the seller
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ListShippingTemplatesResponse"/> of <see cref="ListShippingTemplatesError"/> instance.</returns>
    /// <remarks>
    /// Returns the shipping templates registered to the seller, one page at
    /// a time (V3 parity: <c>getAllShippingTemplates</c>).
    /// <para>
    /// Results use cursor pagination. Pass <c>payload.nextToken</c> from a
    /// response as the <c>nextToken</c> query parameter on the next request to
    /// fetch the following page. When <c>payload.nextToken</c> is absent, there
    /// are no more pages. Tokens are opaque to clients.
    /// </para>
    /// </remarks>
    public Task<ApiResult<ListShippingTemplatesResponse, ListShippingTemplatesError>> ListShippingTemplatesAsResult(ListShippingTemplatesRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping-configuration/shipping-templates"),
            [],
            [new Param("pageSize", request.PageSize), new Param("nextToken", request.NextToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListShippingTemplatesResponse>(),
            ListShippingTemplatesError.Response,
            _auth.SellerAuth.ForScopes("seller-api:fulfillment:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Update a shipping template
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="UpdateShippingTemplateError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Updates the shipping template identified by <c>shipping-template-id</c>.
    /// Unlike create, this also accepts a DEFAULT template: sellers may modify
    /// a system-created DEFAULT template.
    /// The request body replaces the template: send the complete template,
    /// including every ship method and configuration to keep. The template
    /// ID is taken from the path; AFS carries it in the mutation input, and
    /// the facade sets it. Returns 204 on success with no body. On error,
    /// returns the standard error envelope.
    /// </remarks>
    public Task UpdateShippingTemplate(UpdateShippingTemplateRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}"),
            [new TemplateParam("shipping-template-id", request.ShippingTemplateId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            VoidResponse.Instance,
            UpdateShippingTemplateError.Response,
            _auth.SellerAuth.ForScopes("seller-api:fulfillment:write"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Update a shipping template
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="VoidResponse"/> of <see cref="UpdateShippingTemplateError"/> instance.</returns>
    /// <remarks>
    /// Updates the shipping template identified by <c>shipping-template-id</c>.
    /// Unlike create, this also accepts a DEFAULT template: sellers may modify
    /// a system-created DEFAULT template.
    /// The request body replaces the template: send the complete template,
    /// including every ship method and configuration to keep. The template
    /// ID is taken from the path; AFS carries it in the mutation input, and
    /// the facade sets it. Returns 204 on success with no body. On error,
    /// returns the standard error envelope.
    /// </remarks>
    public Task<ApiResult<VoidResponse, UpdateShippingTemplateError>> UpdateShippingTemplateAsResult(UpdateShippingTemplateRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}"),
            [new TemplateParam("shipping-template-id", request.ShippingTemplateId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            VoidResponse.Instance,
            UpdateShippingTemplateError.Response,
            _auth.SellerAuth.ForScopes("seller-api:fulfillment:write"),
            requestOptions,
            cancellationToken);
}
