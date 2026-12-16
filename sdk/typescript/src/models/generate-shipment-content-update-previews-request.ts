import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonBoxUpdateInputInternalSchema,
  commonBoxUpdateInputSchema,
  type CommonBoxUpdateInput,
} from "./common-box-update-input.js";
import {
  commonItemInputInternalSchema,
  commonItemInputSchema,
  type CommonItemInput,
} from "./common-item-input.js";

/** The `generateShipmentContentUpdatePreviews` request. */
export type GenerateShipmentContentUpdatePreviewsRequest = {
  /** A list of boxes that will be present in the shipment after the update. */
  boxes: CommonBoxUpdateInput[];
  /** A list of all items that will be present in the shipment after the update. */
  items: CommonItemInput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const generateShipmentContentUpdatePreviewsRequestProperties: s.Shape<GenerateShipmentContentUpdatePreviewsRequest> =
  {
    boxes: s.array(s.lazy(() => commonBoxUpdateInputInternalSchema)),
    items: s.array(s.lazy(() => commonItemInputInternalSchema)),
  };

export const generateShipmentContentUpdatePreviewsRequestInternalSchema: Schema<GenerateShipmentContentUpdatePreviewsRequest> =
  s.object<GenerateShipmentContentUpdatePreviewsRequest>(
    generateShipmentContentUpdatePreviewsRequestProperties,
    { additionalProperties: s.json() },
  );

export const generateShipmentContentUpdatePreviewsRequestSchema: Schema<GenerateShipmentContentUpdatePreviewsRequest> =
  s.lazySchema(() =>
    s.object<GenerateShipmentContentUpdatePreviewsRequest>(
      {
        ...generateShipmentContentUpdatePreviewsRequestProperties,
        boxes: s.array(s.lazy(() => commonBoxUpdateInputSchema)).check(s.minLength(1), s.maxLength(5000)),
        items: s.array(s.lazy(() => commonItemInputSchema)).check(s.minLength(1), s.maxLength(2000)),
      },
      { additionalProperties: s.json() },
    ),
  );
