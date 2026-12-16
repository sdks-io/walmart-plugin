import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateUploadDestinationResponse = {
  /** The upload destination ID to pass when creating a feed or report */
  uploadDestinationId?: string;
  /** Pre-signed URL for a PUT upload (valid 15 minutes) — do not log */
  url?: string;
  /** HTTP headers to include with the upload PUT request */
  headers?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createUploadDestinationResponseProperties: s.Shape<CreateUploadDestinationResponse> = {
  uploadDestinationId: s.optional(s.string()),
  url: s.optional(s.string()),
  headers: s.optional(s.record(s.string(), s.string())),
};

export const createUploadDestinationResponseInternalSchema: Schema<CreateUploadDestinationResponse> =
  s.object<CreateUploadDestinationResponse>(createUploadDestinationResponseProperties, {
    additionalProperties: s.json(),
  });

export const createUploadDestinationResponseSchema: Schema<CreateUploadDestinationResponse> = s.lazySchema(
  () =>
    s.object<CreateUploadDestinationResponse>(
      {
        ...createUploadDestinationResponseProperties,
        url: s.optional(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
);
