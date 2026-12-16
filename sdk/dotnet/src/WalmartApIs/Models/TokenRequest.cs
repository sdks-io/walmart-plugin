using System;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Core.Validation;
using WalmartApIs.Core.Validation.Attributes;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Information required to request an OAuth access token. Required properties depend on the selected <c>grant_type</c>:
///   - <c>client_credentials</c>: Authenticate the confidential client using HTTP Basic authentication or <c>client_id</c> and <c>client_secret</c> in the request body.
///   - <c>authorization_code</c>: Provide <c>code</c>. Public clients must also provide a Proof Key for Code Exchange (PKCE) <c>code_verifier</c>. Confidential clients can omit <c>code_verifier</c> when they authenticate at the token operation and provide <c>redirect_uri</c>.
///   - <c>refresh_token</c>: Provide <c>refresh_token</c>. Public clients also provide <c>client_id</c>.
/// </summary>
public record TokenRequest
{
    /// <summary>
    /// OAuth grant type used to request the access token.
    /// </summary>
    [JsonPropertyName("grant_type")]
    public required GrantType GrantType
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Client ID for the application. Provide this property when using client credentials in the request body or when required for a public client. Omit it from the request body when using HTTP Basic authentication.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("client_id")]
    public string? ClientId { get; init; }

    /// <summary>
    /// Client secret used to authenticate a confidential client with credentials in the request body. Omit for public clients and when using HTTP Basic authentication. Treat as a secret and do not log it.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("client_secret")]
    public string? ClientSecret { get; init; }

    /// <summary>
    /// Authorization code returned by Walmart Account Login. Used with the <c>authorization_code</c> grant.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("code")]
    public string? Code { get; init; }

    /// <summary>
    /// PKCE verifier associated with the <c>code_challenge</c> from the authorization
    /// request. Required for public clients using the <c>authorization_code</c> grant
    /// and recommended for all clients. Confidential clients can omit this
    /// property only when authenticating at the token operation and providing
    /// <c>redirect_uri</c>.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("code_verifier")]
    [StringLength(128, MinimumLength = 43)]
    [RegularExpression("^[A-Za-z0-9-._~]+$")]
    public string? CodeVerifier { get; init; }

    /// <summary>
    /// Previously issued refresh token used with the <c>refresh_token</c> grant. Treat as a secret and do not log it.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("refresh_token")]
    public string? RefreshToken { get; init; }

    /// <summary>
    /// Redirect URI for the authorization flow. Required when a confidential
    /// client uses the <c>authorization_code</c> grant without <c>code_verifier</c>.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("redirect_uri")]
    [Format(FormatKind.Uri)]
    public string? RedirectUri { get; init; }

    /// <summary>
    /// Requested OAuth scope. For <c>client_credentials</c>, this property is
    /// accepted but does not reduce the access provisioned for the client,
    /// and the response does not echo the value. For <c>refresh_token</c>, the
    /// requested scope must not exceed the scope originally granted.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("scope")]
    public string? Scope { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
