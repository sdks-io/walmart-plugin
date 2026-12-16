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
using WalmartApIs.Requests.FinalPayout;

namespace WalmartApIs.Api;

/// <summary>
/// Final payout case management.
/// </summary>
public sealed class FinalPayout
{
    private readonly RawClient _rawClient;
    private readonly Server _server;
    private readonly AuthSchemes _auth;

    internal FinalPayout(RawClient rawClient, Server server, AuthSchemes auth)
    {
        _rawClient = rawClient;
        _server = server;
        _auth = auth;
    }

    /// <summary>
    /// Get the status of a final payout case
    /// </summary>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="FinalPayoutCaseStatusResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetFinalPayoutCaseStatusError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns the current state, case ID, and payable amount for the authenticated
    /// seller's final payout case (used when a seller account is being offboarded).
    /// <para>
    /// <b>Status: not supported</b> — no GMPPaymentsPlatform endpoint exists for final
    /// payout case tracking. Kept in the spec for SDK/client parity and contract
    /// completeness; always returns 501.
    /// </para>
    /// </remarks>
    public Task<FinalPayoutCaseStatusResponse> GetFinalPayoutCaseStatus(RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/payments/final-payout-cases/status"),
            [],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<FinalPayoutCaseStatusResponse>(),
            GetFinalPayoutCaseStatusError.Response,
            _auth.SellerAuth.ForScopes("seller-api:disbursements:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get the status of a final payout case
    /// </summary>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="FinalPayoutCaseStatusResponse"/> of <see cref="GetFinalPayoutCaseStatusError"/> instance.</returns>
    /// <remarks>
    /// Returns the current state, case ID, and payable amount for the authenticated
    /// seller's final payout case (used when a seller account is being offboarded).
    /// <para>
    /// <b>Status: not supported</b> — no GMPPaymentsPlatform endpoint exists for final
    /// payout case tracking. Kept in the spec for SDK/client parity and contract
    /// completeness; always returns 501.
    /// </para>
    /// </remarks>
    public Task<ApiResult<FinalPayoutCaseStatusResponse, GetFinalPayoutCaseStatusError>> GetFinalPayoutCaseStatusAsResult(RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/payments/final-payout-cases/status"),
            [],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<FinalPayoutCaseStatusResponse>(),
            GetFinalPayoutCaseStatusError.Response,
            _auth.SellerAuth.ForScopes("seller-api:disbursements:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Update the status of a final payout case
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="FinalPayoutCaseStatusResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="UpdateFinalPayoutCaseStatusError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Transitions the authenticated seller's final payout case to Resolved or
    /// Closed, optionally including resolution notes. Requires disbursements:write
    /// scope.
    /// <para>
    /// <b>Status: not supported</b> — no GMPPaymentsPlatform endpoint exists for final
    /// payout case status writes. Kept in the spec for SDK/client parity and
    /// contract completeness; always returns 501.
    /// </para>
    /// </remarks>
    public Task<FinalPayoutCaseStatusResponse> UpdateFinalPayoutCaseStatus(UpdateFinalPayoutCaseStatusOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/payments/final-payout-cases/status"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<FinalPayoutCaseStatusResponse>(),
            UpdateFinalPayoutCaseStatusError.Response,
            _auth.SellerAuth.ForScopes("seller-api:disbursements:write"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Update the status of a final payout case
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="FinalPayoutCaseStatusResponse"/> of <see cref="UpdateFinalPayoutCaseStatusError"/> instance.</returns>
    /// <remarks>
    /// Transitions the authenticated seller's final payout case to Resolved or
    /// Closed, optionally including resolution notes. Requires disbursements:write
    /// scope.
    /// <para>
    /// <b>Status: not supported</b> — no GMPPaymentsPlatform endpoint exists for final
    /// payout case status writes. Kept in the spec for SDK/client parity and
    /// contract completeness; always returns 501.
    /// </para>
    /// </remarks>
    public Task<ApiResult<FinalPayoutCaseStatusResponse, UpdateFinalPayoutCaseStatusError>> UpdateFinalPayoutCaseStatusAsResult(UpdateFinalPayoutCaseStatusOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/payments/final-payout-cases/status"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<FinalPayoutCaseStatusResponse>(),
            UpdateFinalPayoutCaseStatusError.Response,
            _auth.SellerAuth.ForScopes("seller-api:disbursements:write"),
            requestOptions,
            cancellationToken);
}
