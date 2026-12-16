using System.Collections.Generic;
using System.Net.Http;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using WalmartApIs.Core;
using WalmartApIs.Core.Authentication;
using WalmartApIs.Core.Exceptions;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Core.Request;
using WalmartApIs.Core.Response;
using WalmartApIs.Errors;
using WalmartApIs.Requests.Finances;

namespace WalmartApIs.Api;

/// <summary>
/// Financial event groups, financial events, and order-level financial events (consolidated from Pod 5).
/// </summary>
public sealed class Finances
{
    private readonly RawClient _rawClient;
    private readonly Server _server;
    private readonly AuthSchemes _auth;

    internal Finances(RawClient rawClient, Server server, AuthSchemes auth)
    {
        _rawClient = rawClient;
        _server = server;
        _auth = auth;
    }

    /// <summary>
    /// List financial event groups for the authenticated seller
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListFinancialEventGroupsError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns financial event groups for the seller.
    /// <para>
    /// <b>Status: not supported</b> — no upstream endpoint found that models the SP-API
    /// FinancialEventGroup (requires eventGroupId keying, date-range filter, and
    /// cursor pagination). Kept in the spec for SDK/client parity and contract
    /// completeness; always returns 501.
    /// </para>
    /// </remarks>
    public Task<IReadOnlyDictionary<string, JsonElement>> ListFinancialEventGroups(ListFinancialEventGroupsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/payments/finances/financial-event-groups"),
            [],
            [
                new Param("MaxResultsPerPage", request.MaxResultsPerPage),
                new Param("FinancialEventGroupStartedBefore", request.FinancialEventGroupStartedBefore?.ToIso8601()),
                new Param("FinancialEventGroupStartedAfter", request.FinancialEventGroupStartedAfter?.ToIso8601()),
                new Param("NextToken", request.NextToken),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            ListFinancialEventGroupsError.Response,
            _auth.SellerAuth.ForScopes("seller-api:finances:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// List financial event groups for the authenticated seller
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> of <see cref="ListFinancialEventGroupsError"/> instance.</returns>
    /// <remarks>
    /// Returns financial event groups for the seller.
    /// <para>
    /// <b>Status: not supported</b> — no upstream endpoint found that models the SP-API
    /// FinancialEventGroup (requires eventGroupId keying, date-range filter, and
    /// cursor pagination). Kept in the spec for SDK/client parity and contract
    /// completeness; always returns 501.
    /// </para>
    /// </remarks>
    public Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, ListFinancialEventGroupsError>> ListFinancialEventGroupsAsResult(ListFinancialEventGroupsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/payments/finances/financial-event-groups"),
            [],
            [
                new Param("MaxResultsPerPage", request.MaxResultsPerPage),
                new Param("FinancialEventGroupStartedBefore", request.FinancialEventGroupStartedBefore?.ToIso8601()),
                new Param("FinancialEventGroupStartedAfter", request.FinancialEventGroupStartedAfter?.ToIso8601()),
                new Param("NextToken", request.NextToken),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            ListFinancialEventGroupsError.Response,
            _auth.SellerAuth.ForScopes("seller-api:finances:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// List financial events for the authenticated seller
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListFinancialEventsError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns financial events for the authenticated seller via GMP partnerTxnSearch.
    /// <para>
    /// <b>Best-effort implementation</b> — backed by GMP partnerTxnSearch.
    /// Returns transaction records for the seller keyed by partnerId.
    /// </para>
    /// <para>
    /// <b>Unsupported parameters:</b> PostedAfter, PostedBefore, and NextToken are not
    /// supported by the upstream. Supplying any of these parameters returns 400 Bad Request.
    /// </para>
    /// </remarks>
    public Task<IReadOnlyDictionary<string, JsonElement>> ListFinancialEvents(ListFinancialEventsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/payments/finances/financial-events"),
            [],
            [
                new Param("MaxResultsPerPage", request.MaxResultsPerPage),
                new Param("PostedAfter", request.PostedAfter?.ToIso8601()),
                new Param("PostedBefore", request.PostedBefore?.ToIso8601()),
                new Param("NextToken", request.NextToken),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            ListFinancialEventsError.Response,
            _auth.SellerAuth.ForScopes("seller-api:finances:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// List financial events for the authenticated seller
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> of <see cref="ListFinancialEventsError"/> instance.</returns>
    /// <remarks>
    /// Returns financial events for the authenticated seller via GMP partnerTxnSearch.
    /// <para>
    /// <b>Best-effort implementation</b> — backed by GMP partnerTxnSearch.
    /// Returns transaction records for the seller keyed by partnerId.
    /// </para>
    /// <para>
    /// <b>Unsupported parameters:</b> PostedAfter, PostedBefore, and NextToken are not
    /// supported by the upstream. Supplying any of these parameters returns 400 Bad Request.
    /// </para>
    /// </remarks>
    public Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, ListFinancialEventsError>> ListFinancialEventsAsResult(ListFinancialEventsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/payments/finances/financial-events"),
            [],
            [
                new Param("MaxResultsPerPage", request.MaxResultsPerPage),
                new Param("PostedAfter", request.PostedAfter?.ToIso8601()),
                new Param("PostedBefore", request.PostedBefore?.ToIso8601()),
                new Param("NextToken", request.NextToken),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            ListFinancialEventsError.Response,
            _auth.SellerAuth.ForScopes("seller-api:finances:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// List financial events for a specific financial event group
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListFinancialEventsByGroupIdError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns financial events for a specific financial event group.
    /// <para>
    /// <b>Status: not supported</b> — no upstream maps eventGroupId to a financial
    /// event set. Kept in the spec for SDK/client parity and contract completeness; always returns 501.
    /// </para>
    /// </remarks>
    public Task<IReadOnlyDictionary<string, JsonElement>> ListFinancialEventsByGroupId(ListFinancialEventsByGroupIdRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/payments/finances/financial-event-groups/{event-group-id}/financial-events"),
            [new TemplateParam("event-group-id", request.EventGroupId)],
            [
                new Param("MaxResultsPerPage", request.MaxResultsPerPage),
                new Param("PostedAfter", request.PostedAfter?.ToIso8601()),
                new Param("PostedBefore", request.PostedBefore?.ToIso8601()),
                new Param("NextToken", request.NextToken),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            ListFinancialEventsByGroupIdError.Response,
            _auth.SellerAuth.ForScopes("seller-api:finances:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// List financial events for a specific financial event group
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> of <see cref="ListFinancialEventsByGroupIdError"/> instance.</returns>
    /// <remarks>
    /// Returns financial events for a specific financial event group.
    /// <para>
    /// <b>Status: not supported</b> — no upstream maps eventGroupId to a financial
    /// event set. Kept in the spec for SDK/client parity and contract completeness; always returns 501.
    /// </para>
    /// </remarks>
    public Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, ListFinancialEventsByGroupIdError>> ListFinancialEventsByGroupIdAsResult(ListFinancialEventsByGroupIdRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/payments/finances/financial-event-groups/{event-group-id}/financial-events"),
            [new TemplateParam("event-group-id", request.EventGroupId)],
            [
                new Param("MaxResultsPerPage", request.MaxResultsPerPage),
                new Param("PostedAfter", request.PostedAfter?.ToIso8601()),
                new Param("PostedBefore", request.PostedBefore?.ToIso8601()),
                new Param("NextToken", request.NextToken),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            ListFinancialEventsByGroupIdError.Response,
            _auth.SellerAuth.ForScopes("seller-api:finances:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// List financial events for a specific order
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListFinancialEventsByOrderIdError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns financial events for a specific order via GMP commission endpoint.
    /// <para>
    /// <b>Best-effort implementation</b> — returns commission charges only;
    /// refunds, fees, and adjustments are absent. IDOR ownership gate enforced.
    /// </para>
    /// </remarks>
    public Task<IReadOnlyDictionary<string, JsonElement>> ListFinancialEventsByOrderId(ListFinancialEventsByOrderIdRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/payments/finances/orders/{order-id}/financial-events"),
            [new TemplateParam("order-id", request.OrderId)],
            [new Param("MaxResultsPerPage", request.MaxResultsPerPage), new Param("NextToken", request.NextToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            ListFinancialEventsByOrderIdError.Response,
            _auth.SellerAuth.ForScopes("seller-api:finances:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// List financial events for a specific order
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> of <see cref="ListFinancialEventsByOrderIdError"/> instance.</returns>
    /// <remarks>
    /// Returns financial events for a specific order via GMP commission endpoint.
    /// <para>
    /// <b>Best-effort implementation</b> — returns commission charges only;
    /// refunds, fees, and adjustments are absent. IDOR ownership gate enforced.
    /// </para>
    /// </remarks>
    public Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, ListFinancialEventsByOrderIdError>> ListFinancialEventsByOrderIdAsResult(ListFinancialEventsByOrderIdRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/payments/finances/orders/{order-id}/financial-events"),
            [new TemplateParam("order-id", request.OrderId)],
            [new Param("MaxResultsPerPage", request.MaxResultsPerPage), new Param("NextToken", request.NextToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            ListFinancialEventsByOrderIdError.Response,
            _auth.SellerAuth.ForScopes("seller-api:finances:read"),
            requestOptions,
            cancellationToken);
}
