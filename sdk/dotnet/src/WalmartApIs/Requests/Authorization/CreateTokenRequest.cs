using System.ComponentModel.DataAnnotations;
using WalmartApIs.Core.Validation;
using WalmartApIs.Core.Validation.Attributes;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Requests.Authorization;

/// <summary>
/// The inputs of the CreateToken operation.
/// </summary>
public sealed record CreateTokenRequest
{
    /// <summary>
    /// One supported market for the issued access token. Comma-separated values are rejected.
    /// </summary>
    public string? XoTenant { get; init; }

    /// <summary>
    /// OAuth grant type used to request the access token.
    /// </summary>
    public required GrantType GrantType { get; init; }

    /// <summary>
    /// Client ID for the application. Provide this property when using client credentials in the request body or when required for a public client. Omit it from the request body when using HTTP Basic authentication.
    /// </summary>
    public string? ClientId { get; init; }

    /// <summary>
    /// Client secret used to authenticate a confidential client with credentials in the request body. Omit for public clients and when using HTTP Basic authentication. Treat as a secret and do not log it.
    /// </summary>
    public string? ClientSecret { get; init; }

    /// <summary>
    /// Authorization code returned by Walmart Account Login. Used with the <c>authorization_code</c> grant.
    /// </summary>
    public string? Code { get; init; }

    /// <summary>
    /// PKCE verifier associated with the <c>code_challenge</c> from the authorization
    /// request. Required for public clients using the <c>authorization_code</c> grant
    /// and recommended for all clients. Confidential clients can omit this
    /// property only when authenticating at the token operation and providing
    /// <c>redirect_uri</c>.
    /// </summary>
    [StringLength(128, MinimumLength = 43)]
    [RegularExpression("^[A-Za-z0-9-._~]+$")]
    public string? CodeVerifier { get; init; }

    /// <summary>
    /// Previously issued refresh token used with the <c>refresh_token</c> grant. Treat as a secret and do not log it.
    /// </summary>
    public string? RefreshToken { get; init; }

    /// <summary>
    /// Redirect URI for the authorization flow. Required when a confidential
    /// client uses the <c>authorization_code</c> grant without <c>code_verifier</c>.
    /// </summary>
    [Format(FormatKind.Uri)]
    public string? RedirectUri { get; init; }

    /// <summary>
    /// Requested OAuth scope. For <c>client_credentials</c>, this property is
    /// accepted but does not reduce the access provisioned for the client,
    /// and the response does not echo the value. For <c>refresh_token</c>, the
    /// requested scope must not exceed the scope originally granted.
    /// </summary>
    public string? Scope { get; init; }
}
