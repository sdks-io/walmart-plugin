import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Additional HTTP headers returned for an individual batch request. */
export type HttpResponseHeaders = {
  /** Timestamp when the API received the request. */
  date?: string;
  /** Unique identifier for the API request. */
  xRequestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpResponseHeadersSchema: Schema<HttpResponseHeaders> = s.object<HttpResponseHeaders>(
  {
    date: s.optional(s.string()),
    xRequestId: s.optional(s.string()),
    _keysMap: {
      date: "Date",
      xRequestId: "X-Request-Id",
    },
  },
  { additionalProperties: s.json() },
);
