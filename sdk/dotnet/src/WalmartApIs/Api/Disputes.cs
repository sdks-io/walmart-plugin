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

namespace WalmartApIs.Api;

/// <summary>
/// Dispute eligibility for payment issues.
/// </summary>
public sealed class Disputes
{
    private readonly RawClient _rawClient;
    private readonly Server _server;
    private readonly AuthSchemes _auth;

    internal Disputes(RawClient rawClient, Server server, AuthSchemes auth)
    {
        _rawClient = rawClient;
        _server = server;
        _auth = auth;
    }

    /// <summary>
    /// Check if a seller is eligible to raise a payment dispute
    /// </summary>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="DisputeEligibilityResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="CheckDisputeEligibilityError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns whether the authenticated seller is eligible to raise a payment
    /// dispute and, if not, the reason for ineligibility.
    /// <para>
    /// <b>Status: not supported</b> — no GMPPaymentsPlatform endpoint exists for
    /// dispute eligibility checks. Kept in the spec for SDK/client parity and
    /// contract completeness; always returns 501.
    /// </para>
    /// </remarks>
    public Task<DisputeEligibilityResponse> CheckDisputeEligibility(RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/payments/disputes/eligibility"),
            [],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<DisputeEligibilityResponse>(),
            CheckDisputeEligibilityError.Response,
            _auth.SellerAuth.ForScopes("seller-api:disbursements:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Check if a seller is eligible to raise a payment dispute
    /// </summary>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="DisputeEligibilityResponse"/> of <see cref="CheckDisputeEligibilityError"/> instance.</returns>
    /// <remarks>
    /// Returns whether the authenticated seller is eligible to raise a payment
    /// dispute and, if not, the reason for ineligibility.
    /// <para>
    /// <b>Status: not supported</b> — no GMPPaymentsPlatform endpoint exists for
    /// dispute eligibility checks. Kept in the spec for SDK/client parity and
    /// contract completeness; always returns 501.
    /// </para>
    /// </remarks>
    public Task<ApiResult<DisputeEligibilityResponse, CheckDisputeEligibilityError>> CheckDisputeEligibilityAsResult(RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/payments/disputes/eligibility"),
            [],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<DisputeEligibilityResponse>(),
            CheckDisputeEligibilityError.Response,
            _auth.SellerAuth.ForScopes("seller-api:disbursements:read"),
            requestOptions,
            cancellationToken);
}
