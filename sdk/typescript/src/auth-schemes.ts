import type { ClientOptions } from "./client-options.js";
import type { AuthScheme } from "./core/api-request.js";
import {
  basicAuthCredentialsFromEnvironment,
  oauth2ClientCredentialsFromEnvironment,
} from "./core/auth/credentials.js";
import { oauth2RefreshableScheme, oauth2Scheme, type ScopedAuthScheme } from "./core/auth/oauth2-schemes.js";
import {
  oauth2AuthorizationCodeStrategy,
  oauth2ClientCredentialsStrategy,
} from "./core/auth/oauth2-strategies.js";
import { basicAuth } from "./core/auth/schemes.js";
import type { RawClient } from "./core/raw-client.js";
import type { Servers } from "./servers.js";

export type AuthSchemes = {
  readonly sellerAuthAuthorizationCode: AuthScheme;
  readonly sellerAuthClientCredentials: ScopedAuthScheme;
  readonly basicClientAuth: AuthScheme;
  readonly sellerAuth: ScopedAuthScheme;
};

export function buildAuthSchemes(
  options: ClientOptions,
  servers: Servers,
  rawClient: RawClient,
): AuthSchemes {
  return {
    sellerAuthAuthorizationCode: oauth2RefreshableScheme(
      "sellerAuthAuthorizationCode",
      options.sellerAuthAuthorizationCode,
      options.sellerAuthAuthorizationCodeStrategy ??
        oauth2AuthorizationCodeStrategy({
          authorizationUrl: servers.authServer("/authorize"),
          tokenUrl: servers.default("/v4/auth/token"),
          rawClient,
          placement: "header",
        }),
      "seller-api:catalog:read seller-api:catalog:write seller-api:listings:read seller-api:listings:write seller-api:orders:read seller-api:orders:write seller-api:fulfillment:read seller-api:fulfillment:write seller-api:merchant-fulfillment:read seller-api:merchant-fulfillment:write seller-api:inventory:read seller-api:inventory:write seller-api:pricing:read seller-api:pricing:write seller-api:feeds:read seller-api:feeds:write seller-api:uploads:write seller-api:reports:read seller-api:analytics:read seller-api:sellers:read seller-api:finances:read seller-api:notifications:read seller-api:notifications:write offline_access",
    ),
    sellerAuthClientCredentials: oauth2Scheme(
      "sellerAuthClientCredentials",
      options.sellerAuthClientCredentials ??
        oauth2ClientCredentialsFromEnvironment({
          clientId: "WALMART_AP_IS_SELLER_AUTH_CLIENT_CREDENTIALS_CLIENT_ID",
          clientSecret: "WALMART_AP_IS_SELLER_AUTH_CLIENT_CREDENTIALS_CLIENT_SECRET",
          scope: "WALMART_AP_IS_SELLER_AUTH_CLIENT_CREDENTIALS_SCOPE",
        }),
      options.sellerAuthClientCredentialsStrategy ??
        oauth2ClientCredentialsStrategy({
          tokenUrl: servers.default("/v4/auth/token"),
          rawClient,
          placement: "header",
        }),
    ),
    basicClientAuth: basicAuth(
      "basicClientAuth",
      options.basicClientAuth ??
        basicAuthCredentialsFromEnvironment({
          username: "WALMART_AP_IS_BASIC_CLIENT_AUTH_USERNAME",
          password: "WALMART_AP_IS_BASIC_CLIENT_AUTH_PASSWORD",
        }),
    ),
    sellerAuth: oauth2Scheme(
      "sellerAuth",
      options.sellerAuth ??
        oauth2ClientCredentialsFromEnvironment({
          clientId: "WALMART_AP_IS_SELLER_AUTH_CLIENT_ID",
          clientSecret: "WALMART_AP_IS_SELLER_AUTH_CLIENT_SECRET",
          scope: "WALMART_AP_IS_SELLER_AUTH_SCOPE",
        }),
      options.sellerAuthStrategy ??
        oauth2ClientCredentialsStrategy({
          tokenUrl: servers.accessTokenServer("/token"),
          rawClient,
          placement: "header",
        }),
    ),
  };
}
