import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { orAnonymous } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { grantTypeSchema, type GrantType } from "../models/grant-type.js";
import { oAuthErrorInternalSchema, type OAuthError } from "../models/oauth-error.js";
import { tokenResponseSchema, type TokenResponse } from "../models/token-response.js";
import type { Servers } from "../servers.js";

/**
 * Obtain OAuth access tokens for seller-direct and delegated authorization.
 */
export class Authorization {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create an access token
   *
   * @remarks
   * The Authorization API exchanges an OAuth grant for an access token. It supports the
   * `client_credentials`, `authorization_code`, and `refresh_token` grant types.
   *
   * | `grant_type` | Authorization flow | Additional requirements |
   * |--------------|--------------------|-------------------------|
   * | `client_credentials` | Seller-direct | Client authentication |
   * | `authorization_code` | Delegated | `code` and PKCE, or confidential-client authentication and `redirect_uri` |
   * | `refresh_token` | Delegated | `refresh_token`; public clients also send `client_id` |
   *
   * **Client authentication:** Confidential clients can authenticate by sending `client_id` and
   * `client_secret` in the form body (`client_secret_post`) or by using HTTP Basic authentication.
   * Use only one authentication method. When using HTTP Basic authentication, omit `client_id` and
   * `client_secret` from the request body. A request that combines HTTP Basic authentication with
   * body credentials returns `400` with `invalid_request`.
   *
   * Public clients send no client secret. Public clients using the `authorization_code` grant must
   * use PKCE.
   *
   * **`client_credentials`:** Returns an access token without a refresh token. To obtain another
   * access token after expiration, submit another `client_credentials` request. The optional
   * `scope` value is accepted but does not reduce the access provisioned for the client, and the
   * response does not echo `scope`.
   *
   * **`authorization_code`:** Public clients must send a PKCE `code_verifier`. PKCE uses the `S256`
   * challenge method; `plain` is not accepted. Confidential clients can omit `code_verifier` when
   * they authenticate at the token operation and send `redirect_uri`.
   *
   * **`refresh_token`:** Submit a previously issued `refresh_token` to request another access
   * token. Public clients also send `client_id`. If `scope` is provided, it must not exceed the
   * scope originally granted.
   *
   * Send the returned access token with Marketplace V4 API requests as `Authorization: Bearer
   * <token>`. Do not use `WM_SEC.ACCESS_TOKEN`.
   *
   * `x-o-tenant` selects one market when supplied. A direct client active in multiple markets must
   * supply it; a delegated token's IAM market must match it. Without it, a direct client with
   * exactly one active market uses that market, and a delegated token uses its IAM market.
   * Supported values are `WALMART_US`, `WALMART_CA`, `WALMART_MX`, and `WALMART_CL`.
   *
   * Treat access tokens, refresh tokens, and client secrets as sensitive values and do not log
   * them.
   *
   * @returns Returns the access token and related token information.
   *
   * @throws {@link Authorization.CreateTokenError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createToken(
    request: Authorization.CreateTokenRequest,
    options?: RequestOptions,
  ): ApiPromise<TokenResponse, Authorization.CreateTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v4/auth/token"),
        auth: orAnonymous(this.#auth.basicClientAuth),
        pathParams: [],
        query: [],
        headers: [
          { name: "x-o-tenant", value: request.xoTenant, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "grant_type", value: request.grantType, schema: grantTypeSchema },
            { name: "client_id", value: request.clientId, schema: s.optional(s.string()) },
            { name: "client_secret", value: request.clientSecret, schema: s.optional(s.string()) },
            { name: "code", value: request.code, schema: s.optional(s.string()) },
            { name: "code_verifier", value: request.codeVerifier, schema: s.optional(s.string()) },
            { name: "refresh_token", value: request.refreshToken, schema: s.optional(s.string()) },
            { name: "redirect_uri", value: request.redirectUri, schema: s.optional(s.string()) },
            { name: "scope", value: request.scope, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: tokenResponseSchema },
        errorFactory: Authorization.CreateTokenError,
      },
      options,
    );
  }
}

export namespace Authorization {
  export type CreateTokenRequest = {
    /** One supported market for the issued access token. Comma-separated values are rejected. */
    xoTenant?: string;
    /** OAuth grant type used to request the access token. */
    grantType: GrantType;
    /**
     * Client ID for the application. Provide this property when using client credentials in the
     * request body or when required for a public client. Omit it from the request body when using
     * HTTP Basic authentication.
     */
    clientId?: string;
    /**
     * Client secret used to authenticate a confidential client with credentials in the request
     * body. Omit for public clients and when using HTTP Basic authentication. Treat as a secret and
     * do not log it.
     */
    clientSecret?: string;
    /**
     * Authorization code returned by Walmart Account Login. Used with the `authorization_code`
     * grant.
     */
    code?: string;
    /**
     * PKCE verifier associated with the `code_challenge` from the authorization request. Required
     * for public clients using the `authorization_code` grant and recommended for all clients.
     * Confidential clients can omit this property only when authenticating at the token operation
     * and providing `redirect_uri`.
     */
    codeVerifier?: string;
    /**
     * Previously issued refresh token used with the `refresh_token` grant. Treat as a secret and do
     * not log it.
     */
    refreshToken?: string;
    /**
     * Redirect URI for the authorization flow. Required when a confidential client uses the
     * `authorization_code` grant without `code_verifier`.
     */
    redirectUri?: string;
    /**
     * Requested OAuth scope. For `client_credentials`, this property is accepted but does not
     * reduce the access provisioned for the client, and the response does not echo the value. For
     * `refresh_token`, the requested scope must not exceed the scope originally granted.
     */
    scope?: string;
  };

  export const createTokenRequestSchema: Schema<CreateTokenRequest> = s.lazySchema(() =>
    s.object<CreateTokenRequest>({
      xoTenant: s.optional(s.string()),
      grantType: grantTypeSchema,
      clientId: s.optional(s.string()),
      clientSecret: s.optional(s.string()),
      code: s.optional(s.string()),
      codeVerifier: s.optional(
        s.string().check(s.minLength(43), s.maxLength(128), s.pattern("^[A-Za-z0-9-._~]+$")),
      ),
      refreshToken: s.optional(s.string()),
      redirectUri: s.optional(s.string().check(s.url())),
      scope: s.optional(s.string()),
    }),
  );

  export class CreateTokenError extends ApiError {
    declare readonly payload:
      | Declared<"oAuthError", OAuthError>
      | Declared<"oAuthError2", OAuthError>
      | Declared<"oAuthError3", OAuthError>
      | Declared<"oAuthError4", OAuthError>
      | Declared<"oAuthError5", OAuthError>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTokenError> = [
      { on: 400, kind: "oAuthError", decode: { kind: "json", schema: oAuthErrorInternalSchema } },
      { on: 401, kind: "oAuthError2", decode: { kind: "json", schema: oAuthErrorInternalSchema } },
      { on: 429, kind: "oAuthError3", decode: { kind: "json", schema: oAuthErrorInternalSchema } },
      { on: 500, kind: "oAuthError4", decode: { kind: "json", schema: oAuthErrorInternalSchema } },
      { on: 502, kind: "oAuthError5", decode: { kind: "json", schema: oAuthErrorInternalSchema } },
    ];
  }
}
