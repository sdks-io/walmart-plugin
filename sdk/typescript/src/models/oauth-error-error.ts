import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "./error.js";

/**
 * Error information returned when the token request fails. Optional properties are omitted when
 * absent; they are never serialized as JSON null.
 */
export type OAuthErrorError = {
  /** Machine-readable code that identifies the token request error. */
  error: Error;
  /** Human-readable description of the token request error. */
  errorDescription?: string;
  /** Link to additional information about the error. Omitted when no link is available. */
  errorUri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const oAuthErrorErrorProperties: s.Shape<OAuthErrorError> = {
  error: errorSchema,
  errorDescription: s.optional(s.string()),
  errorUri: s.optional(s.string()),
  _keysMap: {
    errorDescription: "error_description",
    errorUri: "error_uri",
  },
};

export const oAuthErrorErrorInternalSchema: Schema<OAuthErrorError> = s.object<OAuthErrorError>(
  oAuthErrorErrorProperties,
  { additionalProperties: s.json() },
);

export const oAuthErrorErrorSchema: Schema<OAuthErrorError> = s.lazySchema(() =>
  s.object<OAuthErrorError>(
    {
      ...oAuthErrorErrorProperties,
      errorUri: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
