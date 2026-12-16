import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ndrActionSchema, type NdrAction } from "./ndr-action.js";

export type SubmitNdrFeedbackRequest = {
  sellerTrackingId: string;
  ndrAction: NdrAction;
  comments?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const submitNdrFeedbackRequestSchema: Schema<SubmitNdrFeedbackRequest> =
  s.object<SubmitNdrFeedbackRequest>(
    {
      sellerTrackingId: s.string(),
      ndrAction: ndrActionSchema,
      comments: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
