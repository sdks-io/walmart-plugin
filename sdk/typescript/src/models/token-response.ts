import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Optional properties are omitted when absent; they are never serialized as JSON null. */
export type TokenResponse = {
  /**
   * Opaque Bearer access token. Send this value as `Authorization: Bearer <token>` when calling
   * Marketplace V4 APIs. Treat as a secret and do not log it.
   */
  accessToken: string;
  /** Token type for the access token. The value is `Bearer`. @default "Bearer" */
  tokenType?: "Bearer";
  /** Access token lifetime, in seconds. */
  expiresIn: number;
  /**
   * Refresh token returned for delegated authorization when `offline_access` was granted. Treat as
   * a secret and do not log it.
   */
  refreshToken?: string;
  /**
   * Space-delimited OAuth scopes granted for delegated authorization. Present when the delegated
   * scope is narrowed from the original grant.
   */
  scope?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tokenResponseSchema: Schema<TokenResponse> = s.object<TokenResponse>(
  {
    accessToken: s.string(),
    tokenType: s.defaulted(s.literal("Bearer"), "Bearer"),
    expiresIn: s.int(),
    refreshToken: s.optional(s.string()),
    scope: s.optional(s.string()),
    _keysMap: {
      accessToken: "access_token",
      tokenType: "token_type",
      expiresIn: "expires_in",
      refreshToken: "refresh_token",
    },
  },
  { additionalProperties: s.json() },
);
