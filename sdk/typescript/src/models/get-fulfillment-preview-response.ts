import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  getFulfillmentPreviewResultSchema,
  type GetFulfillmentPreviewResult,
} from "./get-fulfillment-preview-result.js";

export type GetFulfillmentPreviewResponse = {
  payload?: GetFulfillmentPreviewResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFulfillmentPreviewResponseSchema: Schema<GetFulfillmentPreviewResponse> =
  s.object<GetFulfillmentPreviewResponse>(
    {
      payload: s.optional(s.lazy(() => getFulfillmentPreviewResultSchema)),
    },
    { additionalProperties: s.json() },
  );
