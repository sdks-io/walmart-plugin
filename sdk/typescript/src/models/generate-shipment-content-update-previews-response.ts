import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The `generateShipmentContentUpdatePreviews` response. */
export type GenerateShipmentContentUpdatePreviewsResponse = {
  /** UUID for the given operation. */
  operationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const generateShipmentContentUpdatePreviewsResponseProperties: s.Shape<GenerateShipmentContentUpdatePreviewsResponse> =
  {
    operationId: s.string(),
  };

export const generateShipmentContentUpdatePreviewsResponseInternalSchema: Schema<GenerateShipmentContentUpdatePreviewsResponse> =
  s.object<GenerateShipmentContentUpdatePreviewsResponse>(
    generateShipmentContentUpdatePreviewsResponseProperties,
    { additionalProperties: s.json() },
  );

export const generateShipmentContentUpdatePreviewsResponseSchema: Schema<GenerateShipmentContentUpdatePreviewsResponse> =
  s.lazySchema(() =>
    s.object<GenerateShipmentContentUpdatePreviewsResponse>(
      {
        ...generateShipmentContentUpdatePreviewsResponseProperties,
        operationId: s.string().check(s.minLength(36), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      },
      { additionalProperties: s.json() },
    ),
  );
