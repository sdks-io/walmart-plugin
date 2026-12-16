import type {
  BasicAuthCredentials,
  OAuth2AuthorizationCodeCredentials,
  OAuth2ClientCredentials,
} from "./core/auth/credentials.js";
import type { OAuth2RefreshableTokenStrategy, OAuth2TokenStrategy } from "./core/auth/oauth2-strategies.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * The one token requests every scope this grant declares unless `scope` narrows it.
   *
   * It has no environment variable.
   */
  readonly sellerAuthAuthorizationCode?: OAuth2AuthorizationCodeCredentials | undefined;
  readonly sellerAuthAuthorizationCodeStrategy?:
    | OAuth2RefreshableTokenStrategy<OAuth2AuthorizationCodeCredentials>
    | undefined;
  /**
   * Each call requests the scopes its operation declares, and a token is cached per scope set.
   * Setting `scope` requests that one value for every call and keeps a single token.
   *
   * Unset, it is read from `WALMART_AP_IS_SELLER_AUTH_CLIENT_CREDENTIALS_CLIENT_ID`,
   * `WALMART_AP_IS_SELLER_AUTH_CLIENT_CREDENTIALS_CLIENT_SECRET` and
   * `WALMART_AP_IS_SELLER_AUTH_CLIENT_CREDENTIALS_SCOPE`.
   */
  readonly sellerAuthClientCredentials?: OAuth2ClientCredentials | undefined;
  readonly sellerAuthClientCredentialsStrategy?: OAuth2TokenStrategy<OAuth2ClientCredentials> | undefined;
  /**
   * HTTP Basic authentication for confidential clients using the client ID and client secret.
   * Confidential clients can instead provide `client_id` and `client_secret` in the token request
   * body. Public clients do not use a client secret.
   *
   * @remarks
   * Unset, it is read from `WALMART_AP_IS_BASIC_CLIENT_AUTH_USERNAME` and
   * `WALMART_AP_IS_BASIC_CLIENT_AUTH_PASSWORD`.
   */
  readonly basicClientAuth?: BasicAuthCredentials | undefined;
  /**
   * Each call requests the scopes its operation declares, and a token is cached per scope set.
   * Setting `scope` requests that one value for every call and keeps a single token.
   *
   * Unset, it is read from `WALMART_AP_IS_SELLER_AUTH_CLIENT_ID`,
   * `WALMART_AP_IS_SELLER_AUTH_CLIENT_SECRET` and `WALMART_AP_IS_SELLER_AUTH_SCOPE`.
   */
  readonly sellerAuth?: OAuth2ClientCredentials | undefined;
  readonly sellerAuthStrategy?: OAuth2TokenStrategy<OAuth2ClientCredentials> | undefined;
};

type ServerOptions = {
  readonly serverOptions?: {
    /** Production */
    default?: {
      baseUrl?: string;
    };
    /** Production */
    secondary?: {
      baseUrl?: string;
    };
    /** Production */
    authServer?: {
      baseUrl?: string;
    };
    /** Production */
    defaultCatalogItems?: {
      baseUrl?: string;
    };
    /** Production */
    secondaryCatalogItems?: {
      baseUrl?: string;
    };
    /** Production */
    accessTokenServer?: {
      baseUrl?: string;
    };
  };
};
