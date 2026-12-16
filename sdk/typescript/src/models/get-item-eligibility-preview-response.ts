import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  itemEligibilityPreviewPayloadSchema,
  type ItemEligibilityPreviewPayload,
} from "./item-eligibility-preview-payload.js";

/** Response containing the eligibility preview for the requested item and program. */
export type GetItemEligibilityPreviewResponse = {
  /** Eligibility result for the requested item and program. */
  payload?: ItemEligibilityPreviewPayload;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getItemEligibilityPreviewResponseSchema: Schema<GetItemEligibilityPreviewResponse> =
  s.object<GetItemEligibilityPreviewResponse>(
    {
      payload: s.optional(s.lazy(() => itemEligibilityPreviewPayloadSchema)),
    },
    { additionalProperties: s.json() },
  );
