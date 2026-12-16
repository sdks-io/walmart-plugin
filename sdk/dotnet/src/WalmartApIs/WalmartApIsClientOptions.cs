using System;
using System.Collections.Generic;
using WalmartApIs.Core.Authentication;
using WalmartApIs.Core.Authentication.Basic;
using WalmartApIs.Core.Authentication.OAuth2.AuthorizationCode;
using WalmartApIs.Core.Authentication.OAuth2.ClientCredentials;
using WalmartApIs.Core.Configuration;
using WalmartApIs.Core.Hooks;
using WalmartApIs.Servers;

namespace WalmartApIs;

public class WalmartApIsClientOptions
{
    public ServerEnvironment Environment { get; set; } = ServerEnvironment.Default();
    public RetryOptions Retry { get; set; } = new();
    public LoggingOptions Logging { get; set; } = new();
    public TimeProvider TimeProvider { get; set; } = TimeProvider.System;
    public ServerOptions Server { get; set; } = new();
    public TimeSpan Timeout { get; set; } = TimeSpan.FromSeconds(100);
    /// <summary>
    /// Maximum time to wait for the next frame of a streaming (SSE) response before the stream is
    /// torn down with a timeout. Bounds only the wait for the server between frames, never the
    /// caller's own processing time. Set to <c>System.Threading.Timeout.InfiniteTimeSpan</c> to wait
    /// indefinitely.
    /// </summary>
    public TimeSpan StreamReadTimeout { get; set; } = TimeSpan.FromSeconds(60);
    public IReadOnlyList<SdkHook> Hooks { get; set; } = [];
    public OAuth2AuthorizationCodeCredentials? SellerAuthAuthorizationCode { get; set; }
    public OAuth2ClientCredentials? SellerAuthClientCredentials { get; set; }
    /// <summary>
    /// HTTP Basic authentication for confidential clients using the client ID and client secret. Confidential clients can instead provide <c>client_id</c> and <c>client_secret</c> in the token request body. Public clients do not use a client secret.
    /// </summary>
    public BasicAuthCredentials? BasicClientAuth { get; set; }
    public CredentialProvider<BasicAuthCredentials>? BasicClientAuthProvider { get; set; }
    public OAuth2ClientCredentials? SellerAuth { get; set; }
}
