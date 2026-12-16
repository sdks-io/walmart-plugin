import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Error information returned when the request is unsuccessful. */
export type ErrorCatalogItems = {
  /** Machine-readable error code that identifies the type of error that occurred. */
  code: string;
  /** Human-readable message that describes the error condition. */
  message: string;
  /**
   * Additional context or field-level detail to help the caller understand or resolve the error.
   */
  details?: string;
  /**
   * RFC 6901 JSON Pointer, as a URI fragment, to the request-body member this error is about (e.g.
   * `#/orderLines/0/quantity`). Present only for request-body validation errors, as in RFC 9457
   * section 3.
   */
  pointer?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorCatalogItemsSchema: Schema<ErrorCatalogItems> = s.object<ErrorCatalogItems>(
  {
    code: s.string(),
    message: s.string(),
    details: s.optional(s.string()),
    pointer: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
