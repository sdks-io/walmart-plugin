using WalmartApIs.Core;
using WalmartApIs.Core.Authentication;
using WalmartApIs.Core.Authentication.Basic;
using WalmartApIs.Core.Authentication.OAuth2;
using WalmartApIs.Core.Authentication.OAuth2.AuthorizationCode;
using WalmartApIs.Core.Authentication.OAuth2.ClientCredentials;

namespace WalmartApIs;

internal sealed class AuthSchemes
{
    public IAuthScheme SellerAuthAuthorizationCode { get; }
    public IAuthScheme SellerAuthClientCredentials { get; }
    public IAuthScheme BasicClientAuth { get; }
    public IAuthScheme SellerAuth { get; }

    public AuthSchemes(WalmartApIsClientOptions options, Server server, RawClient rawClient, UriFactory urlFactory)
    {
        SellerAuthAuthorizationCode =
            OAuth2RefreshableScheme<OAuth2AuthorizationCodeCredentials>.Create(
                "SellerAuthAuthorizationCode",
                options.SellerAuthAuthorizationCode,
                OAuth2AuthorizationCodeStrategy.ForBasicAuthRequest(
                    server.AuthServer("/authorize"),
                    server.Default("/v4/auth/token"),
                    rawClient,
                    urlFactory),
                options.TimeProvider,
                scope: "seller-api:catalog:read seller-api:catalog:write seller-api:listings:read seller-api:listings:write seller-api:orders:read seller-api:orders:write seller-api:fulfillment:read seller-api:fulfillment:write seller-api:merchant-fulfillment:read seller-api:merchant-fulfillment:write seller-api:inventory:read seller-api:inventory:write seller-api:pricing:read seller-api:pricing:write seller-api:feeds:read seller-api:feeds:write seller-api:uploads:write seller-api:reports:read seller-api:analytics:read seller-api:sellers:read seller-api:finances:read seller-api:notifications:read seller-api:notifications:write offline_access");
        SellerAuthClientCredentials =
            OAuth2Scheme<OAuth2ClientCredentials>.Create(
                "SellerAuthClientCredentials",
                options.SellerAuthClientCredentials.WithEnvironmentDefaults(
                    "WALMART_AP_IS_SELLER_AUTH_CLIENT_CREDENTIALS_CLIENT_ID",
                    "WALMART_AP_IS_SELLER_AUTH_CLIENT_CREDENTIALS_CLIENT_SECRET",
                    "WALMART_AP_IS_SELLER_AUTH_CLIENT_CREDENTIALS_SCOPE"),
                OAuth2ClientCredentialsStrategy.ForBasicAuthRequest(server.Default("/v4/auth/token"), rawClient),
                options.TimeProvider);
        BasicClientAuth =
            BasicAuthScheme.Create(
                "BasicClientAuth",
                options.BasicClientAuthProvider,
                options.BasicClientAuth.WithEnvironmentDefaults(
                    "WALMART_AP_IS_BASIC_CLIENT_AUTH_USERNAME",
                    "WALMART_AP_IS_BASIC_CLIENT_AUTH_PASSWORD"));
        SellerAuth =
            OAuth2Scheme<OAuth2ClientCredentials>.Create(
                "SellerAuth",
                options.SellerAuth.WithEnvironmentDefaults(
                    "WALMART_AP_IS_SELLER_AUTH_CLIENT_ID",
                    "WALMART_AP_IS_SELLER_AUTH_CLIENT_SECRET",
                    "WALMART_AP_IS_SELLER_AUTH_SCOPE"),
                OAuth2ClientCredentialsStrategy.ForBasicAuthRequest(server.AccessTokenServer("/token"), rawClient),
                options.TimeProvider);
    }
}
