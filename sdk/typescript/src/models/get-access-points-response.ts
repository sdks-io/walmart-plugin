import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  payloadGetAccessPointsResponseSchema,
  type PayloadGetAccessPointsResponse,
} from "./payload-get-access-points-response.js";

export type GetAccessPointsResponse = {
  payload?: PayloadGetAccessPointsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAccessPointsResponseSchema: Schema<GetAccessPointsResponse> =
  s.object<GetAccessPointsResponse>(
    {
      payload: s.optional(s.lazy(() => payloadGetAccessPointsResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
