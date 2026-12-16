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
using WalmartApIs.Requests.Payouts;

namespace WalmartApIs.Api;

/// <summary>
/// Payout status, eligibility, and initiation.
/// </summary>
public sealed class Payouts
{
    private readonly RawClient _rawClient;
    private readonly Server _server;
    private readonly AuthSchemes _auth;

    internal Payouts(RawClient rawClient, Server server, AuthSchemes auth)
    {
        _rawClient = rawClient;
        _server = server;
        _auth = auth;
    }

    /// <summary>
    /// Enable or disable automatic payout scheduling
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="PayoutStatusResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ConfigureAutoPayoutError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Enables or disables automatic scheduled payouts for the authenticated seller.
    /// When enabled, payouts are triggered automatically on the standard settlement
    /// cadence. Returns updated payout status. Requires disbursements:write scope.
    /// <para>
    /// <b>Status: not supported</b> — no GMPPaymentsPlatform endpoint exists for
    /// writing auto-payout configuration. Kept in the spec for SDK/client parity
    /// and contract completeness; always returns 501.
    /// </para>
    /// </remarks>
    public Task<PayoutStatusResponse> ConfigureAutoPayout(ConfigureAutoPayoutOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/payments/payout-settings"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<PayoutStatusResponse>(),
            ConfigureAutoPayoutError.Response,
            _auth.SellerAuth.ForScopes("seller-api:disbursements:write"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Enable or disable automatic payout scheduling
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="PayoutStatusResponse"/> of <see cref="ConfigureAutoPayoutError"/> instance.</returns>
    /// <remarks>
    /// Enables or disables automatic scheduled payouts for the authenticated seller.
    /// When enabled, payouts are triggered automatically on the standard settlement
    /// cadence. Returns updated payout status. Requires disbursements:write scope.
    /// <para>
    /// <b>Status: not supported</b> — no GMPPaymentsPlatform endpoint exists for
    /// writing auto-payout configuration. Kept in the spec for SDK/client parity
    /// and contract completeness; always returns 501.
    /// </para>
    /// </remarks>
    public Task<ApiResult<PayoutStatusResponse, ConfigureAutoPayoutError>> ConfigureAutoPayoutAsResult(ConfigureAutoPayoutOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/payments/payout-settings"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<PayoutStatusResponse>(),
            ConfigureAutoPayoutError.Response,
            _auth.SellerAuth.ForScopes("seller-api:disbursements:write"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get annual statement options and opt-in status
    /// </summary>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="AnnualStatementOptsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetAnnualStatementOptsError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns whether the authenticated seller is opted in to annual statement
    /// generation and the current statement year. Delegates to GMPPaymentsPlatform
    /// GET /annualStatementOpts/{partnerId}.
    /// </remarks>
    public Task<AnnualStatementOptsResponse> GetAnnualStatementOpts(RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/payments/annual-statement-opts"),
            [],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<AnnualStatementOptsResponse>(),
            GetAnnualStatementOptsError.Response,
            _auth.SellerAuth.ForScopes("seller-api:disbursements:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get annual statement options and opt-in status
    /// </summary>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="AnnualStatementOptsResponse"/> of <see cref="GetAnnualStatementOptsError"/> instance.</returns>
    /// <remarks>
    /// Returns whether the authenticated seller is opted in to annual statement
    /// generation and the current statement year. Delegates to GMPPaymentsPlatform
    /// GET /annualStatementOpts/{partnerId}.
    /// </remarks>
    public Task<ApiResult<AnnualStatementOptsResponse, GetAnnualStatementOptsError>> GetAnnualStatementOptsAsResult(RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/payments/annual-statement-opts"),
            [],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<AnnualStatementOptsResponse>(),
            GetAnnualStatementOptsError.Response,
            _auth.SellerAuth.ForScopes("seller-api:disbursements:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Check eligibility for on-demand accelerated payout
    /// </summary>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="FasterPayoutEligibilityResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetFasterPayoutEligibilityError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns whether the authenticated seller is eligible for an on-demand
    /// faster payout, along with the approved amount and any ineligibility reason.
    /// Delegates to GMPPaymentsPlatform GET /fasterPayout/eligibility/{partnerId}.
    /// </remarks>
    public Task<FasterPayoutEligibilityResponse> GetFasterPayoutEligibility(RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/payments/payouts/eligibility"),
            [],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<FasterPayoutEligibilityResponse>(),
            GetFasterPayoutEligibilityError.Response,
            _auth.SellerAuth.ForScopes("seller-api:disbursements:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Check eligibility for on-demand accelerated payout
    /// </summary>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="FasterPayoutEligibilityResponse"/> of <see cref="GetFasterPayoutEligibilityError"/> instance.</returns>
    /// <remarks>
    /// Returns whether the authenticated seller is eligible for an on-demand
    /// faster payout, along with the approved amount and any ineligibility reason.
    /// Delegates to GMPPaymentsPlatform GET /fasterPayout/eligibility/{partnerId}.
    /// </remarks>
    public Task<ApiResult<FasterPayoutEligibilityResponse, GetFasterPayoutEligibilityError>> GetFasterPayoutEligibilityAsResult(RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/payments/payouts/eligibility"),
            [],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<FasterPayoutEligibilityResponse>(),
            GetFasterPayoutEligibilityError.Response,
            _auth.SellerAuth.ForScopes("seller-api:disbursements:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get current payout status for the authenticated seller
    /// </summary>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="PayoutStatusResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetPaymentStatusError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns the current payout status for the authenticated seller, including
    /// scheduled payout date, amount, and lifecycle state (Pending, Processing,
    /// Completed, Failed, OnHold). Delegates to GMPPaymentsPlatform.
    /// </remarks>
    public Task<PayoutStatusResponse> GetPaymentStatus(RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/payments/status"),
            [],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<PayoutStatusResponse>(),
            GetPaymentStatusError.Response,
            _auth.SellerAuth.ForScopes("seller-api:disbursements:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get current payout status for the authenticated seller
    /// </summary>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="PayoutStatusResponse"/> of <see cref="GetPaymentStatusError"/> instance.</returns>
    /// <remarks>
    /// Returns the current payout status for the authenticated seller, including
    /// scheduled payout date, amount, and lifecycle state (Pending, Processing,
    /// Completed, Failed, OnHold). Delegates to GMPPaymentsPlatform.
    /// </remarks>
    public Task<ApiResult<PayoutStatusResponse, GetPaymentStatusError>> GetPaymentStatusAsResult(RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/payments/status"),
            [],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<PayoutStatusResponse>(),
            GetPaymentStatusError.Response,
            _auth.SellerAuth.ForScopes("seller-api:disbursements:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Initiate an on-demand accelerated payout
    /// </summary>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="InitiatePayoutResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="InitiateFasterPayoutError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Triggers an immediate on-demand payout for the authenticated seller,
    /// bypassing the standard settlement schedule. Returns the payout ID and
    /// initial status. Requires disbursements:write scope.
    /// <para>
    /// <b>Status: not supported</b> — no GMPPaymentsPlatform endpoint exists for
    /// initiating a payout on demand. Kept in the spec for SDK/client parity
    /// and contract completeness; always returns 501.
    /// </para>
    /// </remarks>
    public Task<InitiatePayoutResponse> InitiateFasterPayout(RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/payments/payouts"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            EmptyBody.Instance,
            JsonResponse.Create<InitiatePayoutResponse>(),
            InitiateFasterPayoutError.Response,
            _auth.SellerAuth.ForScopes("seller-api:disbursements:write"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Initiate an on-demand accelerated payout
    /// </summary>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="InitiatePayoutResponse"/> of <see cref="InitiateFasterPayoutError"/> instance.</returns>
    /// <remarks>
    /// Triggers an immediate on-demand payout for the authenticated seller,
    /// bypassing the standard settlement schedule. Returns the payout ID and
    /// initial status. Requires disbursements:write scope.
    /// <para>
    /// <b>Status: not supported</b> — no GMPPaymentsPlatform endpoint exists for
    /// initiating a payout on demand. Kept in the spec for SDK/client parity
    /// and contract completeness; always returns 501.
    /// </para>
    /// </remarks>
    public Task<ApiResult<InitiatePayoutResponse, InitiateFasterPayoutError>> InitiateFasterPayoutAsResult(RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/payments/payouts"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            EmptyBody.Instance,
            JsonResponse.Create<InitiatePayoutResponse>(),
            InitiateFasterPayoutError.Response,
            _auth.SellerAuth.ForScopes("seller-api:disbursements:write"),
            requestOptions,
            cancellationToken);
}
