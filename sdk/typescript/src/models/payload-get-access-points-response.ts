import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessPointSchema, type AccessPoint } from "./access-point.js";

export type PayloadGetAccessPointsResponse = {
  accessPoints?: AccessPoint[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const payloadGetAccessPointsResponseSchema: Schema<PayloadGetAccessPointsResponse> =
  s.object<PayloadGetAccessPointsResponse>(
    {
      accessPoints: s.optional(s.array(s.lazy(() => accessPointSchema))),
    },
    { additionalProperties: s.json() },
  );
