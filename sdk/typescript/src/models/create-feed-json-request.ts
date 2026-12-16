import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateFeedJsonRequest = {
  /** Feed payload as inline JSON. Structure varies by feedType. */
  feedData: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFeedJsonRequestSchema: Schema<CreateFeedJsonRequest> = s.object<CreateFeedJsonRequest>(
  {
    feedData: s.record(s.string(), s.unknown()),
  },
  { additionalProperties: s.json() },
);
