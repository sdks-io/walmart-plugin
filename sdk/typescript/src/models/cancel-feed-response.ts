import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelFeedResponse = {
  /** The feed that was requested to be cancelled */
  feedId: string;
  /** Result of the cancellation request */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelFeedResponseSchema: Schema<CancelFeedResponse> = s.object<CancelFeedResponse>(
  {
    feedId: s.string(),
    status: s.string(),
  },
  { additionalProperties: s.json() },
);
