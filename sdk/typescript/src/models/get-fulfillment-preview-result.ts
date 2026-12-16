import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fulfillmentPreviewSchema, type FulfillmentPreview } from "./fulfillment-preview.js";

export type GetFulfillmentPreviewResult = {
  fulfillmentPreviews?: FulfillmentPreview[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFulfillmentPreviewResultSchema: Schema<GetFulfillmentPreviewResult> =
  s.object<GetFulfillmentPreviewResult>(
    {
      fulfillmentPreviews: s.optional(s.array(s.lazy(() => fulfillmentPreviewSchema))),
    },
    { additionalProperties: s.json() },
  );
