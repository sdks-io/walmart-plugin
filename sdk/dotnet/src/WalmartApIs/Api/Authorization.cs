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
using WalmartApIs.Requests.Authorization;

namespace WalmartApIs.Api;

/// <summary>
/// Obtain OAuth access tokens for seller-direct and delegated authorization.
/// </summary>
public sealed class Authorization
{
    private readonly RawClient _rawClient;
    private readonly Server _server;
    private readonly AuthSchemes _auth;

    internal Authorization(RawClient rawClient, Server server, AuthSchemes auth)
    {
        _rawClient = rawClient;
        _server = server;
        _auth = auth;
    }

    /// <summary>
    /// Create an access token
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="TokenResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="CreateTokenError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// The Authorization API exchanges an OAuth grant for an access token. It supports the <c>client_credentials</c>, <c>authorization_code</c>, and <c>refresh_token</c> grant types.
    /// <para>
    /// | <c>grant_type</c> | Authorization flow | Additional requirements |
    /// |--------------|--------------------|-------------------------|
    /// | <c>client_credentials</c> | Seller-direct | Client authentication |
    /// | <c>authorization_code</c> | Delegated | <c>code</c> and PKCE, or confidential-client authentication and <c>redirect_uri</c> |
    /// | <c>refresh_token</c> | Delegated | <c>refresh_token</c>; public clients also send <c>client_id</c> |
    /// </para>
    /// <para>
    /// <b>Client authentication:</b> Confidential clients can authenticate by sending
    /// <c>client_id</c> and <c>client_secret</c> in the form body (<c>client_secret_post</c>) or
    /// by using HTTP Basic authentication. Use only one authentication method.
    /// When using HTTP Basic authentication, omit <c>client_id</c> and <c>client_secret</c>
    /// from the request body. A request that combines HTTP Basic authentication
    /// with body credentials returns <c>400</c> with <c>invalid_request</c>.
    /// </para>
    /// <para>
    /// Public clients send no client secret. Public clients using the
    /// <c>authorization_code</c> grant must use PKCE.
    /// </para>
    /// <para>
    /// <b><c>client_credentials</c>:</b> Returns an access token without a refresh token.
    /// To obtain another access token after expiration, submit another
    /// <c>client_credentials</c> request. The optional <c>scope</c> value is accepted but
    /// does not reduce the access provisioned for the client, and the response
    /// does not echo <c>scope</c>.
    /// </para>
    /// <para>
    /// <b><c>authorization_code</c>:</b> Public clients must send a PKCE <c>code_verifier</c>.
    /// PKCE uses the <c>S256</c> challenge method; <c>plain</c> is not accepted.
    /// Confidential clients can omit <c>code_verifier</c> when they authenticate at
    /// the token operation and send <c>redirect_uri</c>.
    /// </para>
    /// <para>
    /// <b><c>refresh_token</c>:</b> Submit a previously issued <c>refresh_token</c> to request
    /// another access token. Public clients also send <c>client_id</c>. If <c>scope</c> is
    /// provided, it must not exceed the scope originally granted.
    /// </para>
    /// <para>
    /// Send the returned access token with Marketplace V4 API requests as
    /// <c>Authorization: Bearer &lt;token&gt;</c>. Do not use <c>WM_SEC.ACCESS_TOKEN</c>.
    /// </para>
    /// <para>
    /// <c>x-o-tenant</c> selects one market when supplied. A direct client active in multiple
    /// markets must supply it; a delegated token's IAM market must match it. Without it,
    /// a direct client with exactly one active market uses that market, and a delegated
    /// token uses its IAM market. Supported values are <c>WALMART_US</c>, <c>WALMART_CA</c>,
    /// <c>WALMART_MX</c>, and <c>WALMART_CL</c>.
    /// </para>
    /// <para>
    /// Treat access tokens, refresh tokens, and client secrets as sensitive values
    /// and do not log them.
    /// </para>
    /// </remarks>
    public Task<TokenResponse> CreateToken(CreateTokenRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.Default("/v4/auth/token"),
            [],
            [],
            [new HeaderParam("x-o-tenant", request.XoTenant), new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            FormUrlEncodedRequest.Create(
                new Param("grant_type", request.GrantType),
                new Param("client_id", request.ClientId),
                new Param("client_secret", request.ClientSecret),
                new Param("code", request.Code),
                new Param("code_verifier", request.CodeVerifier),
                new Param("refresh_token", request.RefreshToken),
                new Param("redirect_uri", request.RedirectUri),
                new Param("scope", request.Scope)),
            JsonResponse.Create<TokenResponse>(),
            CreateTokenError.Response,
            _auth.BasicClientAuth.OrAnonymous(),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Create an access token
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="TokenResponse"/> of <see cref="CreateTokenError"/> instance.</returns>
    /// <remarks>
    /// The Authorization API exchanges an OAuth grant for an access token. It supports the <c>client_credentials</c>, <c>authorization_code</c>, and <c>refresh_token</c> grant types.
    /// <para>
    /// | <c>grant_type</c> | Authorization flow | Additional requirements |
    /// |--------------|--------------------|-------------------------|
    /// | <c>client_credentials</c> | Seller-direct | Client authentication |
    /// | <c>authorization_code</c> | Delegated | <c>code</c> and PKCE, or confidential-client authentication and <c>redirect_uri</c> |
    /// | <c>refresh_token</c> | Delegated | <c>refresh_token</c>; public clients also send <c>client_id</c> |
    /// </para>
    /// <para>
    /// <b>Client authentication:</b> Confidential clients can authenticate by sending
    /// <c>client_id</c> and <c>client_secret</c> in the form body (<c>client_secret_post</c>) or
    /// by using HTTP Basic authentication. Use only one authentication method.
    /// When using HTTP Basic authentication, omit <c>client_id</c> and <c>client_secret</c>
    /// from the request body. A request that combines HTTP Basic authentication
    /// with body credentials returns <c>400</c> with <c>invalid_request</c>.
    /// </para>
    /// <para>
    /// Public clients send no client secret. Public clients using the
    /// <c>authorization_code</c> grant must use PKCE.
    /// </para>
    /// <para>
    /// <b><c>client_credentials</c>:</b> Returns an access token without a refresh token.
    /// To obtain another access token after expiration, submit another
    /// <c>client_credentials</c> request. The optional <c>scope</c> value is accepted but
    /// does not reduce the access provisioned for the client, and the response
    /// does not echo <c>scope</c>.
    /// </para>
    /// <para>
    /// <b><c>authorization_code</c>:</b> Public clients must send a PKCE <c>code_verifier</c>.
    /// PKCE uses the <c>S256</c> challenge method; <c>plain</c> is not accepted.
    /// Confidential clients can omit <c>code_verifier</c> when they authenticate at
    /// the token operation and send <c>redirect_uri</c>.
    /// </para>
    /// <para>
    /// <b><c>refresh_token</c>:</b> Submit a previously issued <c>refresh_token</c> to request
    /// another access token. Public clients also send <c>client_id</c>. If <c>scope</c> is
    /// provided, it must not exceed the scope originally granted.
    /// </para>
    /// <para>
    /// Send the returned access token with Marketplace V4 API requests as
    /// <c>Authorization: Bearer &lt;token&gt;</c>. Do not use <c>WM_SEC.ACCESS_TOKEN</c>.
    /// </para>
    /// <para>
    /// <c>x-o-tenant</c> selects one market when supplied. A direct client active in multiple
    /// markets must supply it; a delegated token's IAM market must match it. Without it,
    /// a direct client with exactly one active market uses that market, and a delegated
    /// token uses its IAM market. Supported values are <c>WALMART_US</c>, <c>WALMART_CA</c>,
    /// <c>WALMART_MX</c>, and <c>WALMART_CL</c>.
    /// </para>
    /// <para>
    /// Treat access tokens, refresh tokens, and client secrets as sensitive values
    /// and do not log them.
    /// </para>
    /// </remarks>
    public Task<ApiResult<TokenResponse, CreateTokenError>> CreateTokenAsResult(CreateTokenRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.Default("/v4/auth/token"),
            [],
            [],
            [new HeaderParam("x-o-tenant", request.XoTenant), new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            FormUrlEncodedRequest.Create(
                new Param("grant_type", request.GrantType),
                new Param("client_id", request.ClientId),
                new Param("client_secret", request.ClientSecret),
                new Param("code", request.Code),
                new Param("code_verifier", request.CodeVerifier),
                new Param("refresh_token", request.RefreshToken),
                new Param("redirect_uri", request.RedirectUri),
                new Param("scope", request.Scope)),
            JsonResponse.Create<TokenResponse>(),
            CreateTokenError.Response,
            _auth.BasicClientAuth.OrAnonymous(),
            requestOptions,
            cancellationToken);
}
