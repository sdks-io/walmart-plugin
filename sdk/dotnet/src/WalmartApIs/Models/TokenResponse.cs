using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Optional properties are omitted when absent; they are never serialized as JSON null.
/// </summary>
public record TokenResponse
{
    /// <summary>
    /// Opaque Bearer access token. Send this value as
    /// <c>Authorization: Bearer &lt;token&gt;</c> when calling Marketplace V4 APIs.
    /// Treat as a secret and do not log it.
    /// </summary>
    [JsonPropertyName("access_token")]
    public required string AccessToken
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Token type for the access token. The value is <c>Bearer</c>.
    /// </summary>
    [JsonInclude]
    [JsonPropertyName("token_type")]
    public string TokenType { get; private init; } = "Bearer";

    /// <summary>
    /// Access token lifetime, in seconds.
    /// </summary>
    [JsonPropertyName("expires_in")]
    public required int ExpiresIn { get; init; }

    /// <summary>
    /// Refresh token returned for delegated authorization when <c>offline_access</c>
    /// was granted. Treat as a secret and do not log it.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("refresh_token")]
    public string? RefreshToken { get; init; }

    /// <summary>
    /// Space-delimited OAuth scopes granted for delegated authorization.
    /// Present when the delegated scope is narrowed from the original grant.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("scope")]
    public string? Scope { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
