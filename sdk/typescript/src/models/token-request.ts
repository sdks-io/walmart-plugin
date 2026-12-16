import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { grantTypeSchema, type GrantType } from "./grant-type.js";

/**
 * Information required to request an OAuth access token. Required properties depend on the selected
 * `grant_type`:
 *   - `client_credentials`: Authenticate the confidential client using HTTP Basic authentication or
 *     `client_id` and `client_secret` in the request body.
 *   - `authorization_code`: Provide `code`. Public clients must also provide a Proof Key for Code
 *     Exchange (PKCE) `code_verifier`. Confidential clients can omit `code_verifier` when they
 *     authenticate at the token operation and provide `redirect_uri`.
 *   - `refresh_token`: Provide `refresh_token`. Public clients also provide `client_id`.
 */
export type TokenRequest = {
  /** OAuth grant type used to request the access token. */
  grantType: GrantType;
  /**
   * Client ID for the application. Provide this property when using client credentials in the
   * request body or when required for a public client. Omit it from the request body when using
   * HTTP Basic authentication.
   */
  clientId?: string;
  /**
   * Client secret used to authenticate a confidential client with credentials in the request body.
   * Omit for public clients and when using HTTP Basic authentication. Treat as a secret and do not
   * log it.
   */
  clientSecret?: string;
  /**
   * Authorization code returned by Walmart Account Login. Used with the `authorization_code` grant.
   */
  code?: string;
  /**
   * PKCE verifier associated with the `code_challenge` from the authorization request. Required for
   * public clients using the `authorization_code` grant and recommended for all clients.
   * Confidential clients can omit this property only when authenticating at the token operation and
   * providing `redirect_uri`.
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
   * Requested OAuth scope. For `client_credentials`, this property is accepted but does not reduce
   * the access provisioned for the client, and the response does not echo the value. For
   * `refresh_token`, the requested scope must not exceed the scope originally granted.
   */
  scope?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const tokenRequestProperties: s.Shape<TokenRequest> = {
  grantType: grantTypeSchema,
  clientId: s.optional(s.string()),
  clientSecret: s.optional(s.string()),
  code: s.optional(s.string()),
  codeVerifier: s.optional(s.string()),
  refreshToken: s.optional(s.string()),
  redirectUri: s.optional(s.string()),
  scope: s.optional(s.string()),
  _keysMap: {
    grantType: "grant_type",
    clientId: "client_id",
    clientSecret: "client_secret",
    codeVerifier: "code_verifier",
    refreshToken: "refresh_token",
    redirectUri: "redirect_uri",
  },
};

export const tokenRequestInternalSchema: Schema<TokenRequest> = s.object<TokenRequest>(
  tokenRequestProperties,
  { additionalProperties: s.json() },
);

export const tokenRequestSchema: Schema<TokenRequest> = s.lazySchema(() =>
  s.object<TokenRequest>(
    {
      ...tokenRequestProperties,
      codeVerifier: s.optional(
        s.string().check(s.minLength(43), s.maxLength(128), s.pattern("^[A-Za-z0-9-._~]+$")),
      ),
      redirectUri: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
