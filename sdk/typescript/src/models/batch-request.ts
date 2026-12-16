import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { httpMethodEnumSchema, type HttpMethodEnum } from "./http-method-enum.js";

/** Common properties for individual API requests submitted as part of a batch. */
export type BatchRequest = {
  /** Resource path of the operation being called in the batch, without query parameters. */
  uri: string;
  /** HTTP method used for the individual API request in the batch. */
  method: HttpMethodEnum;
  /** Additional HTTP headers to send with an individual batch request. */
  headers?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchRequestSchema: Schema<BatchRequest> = s.object<BatchRequest>(
  {
    uri: s.string(),
    method: httpMethodEnumSchema,
    headers: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
