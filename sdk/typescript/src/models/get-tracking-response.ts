import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  payloadGetTrackingResponseSchema,
  type PayloadGetTrackingResponse,
} from "./payload-get-tracking-response.js";

export type GetTrackingResponse = {
  payload?: PayloadGetTrackingResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTrackingResponseSchema: Schema<GetTrackingResponse> = s.object<GetTrackingResponse>(
  {
    payload: s.optional(s.lazy(() => payloadGetTrackingResponseSchema)),
  },
  { additionalProperties: s.json() },
);
