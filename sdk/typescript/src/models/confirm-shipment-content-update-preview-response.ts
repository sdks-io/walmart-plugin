import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The `confirmShipmentContentUpdatePreview` response. */
export type ConfirmShipmentContentUpdatePreviewResponse = {
  /** UUID for the given operation. */
  operationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const confirmShipmentContentUpdatePreviewResponseProperties: s.Shape<ConfirmShipmentContentUpdatePreviewResponse> =
  {
    operationId: s.string(),
  };

export const confirmShipmentContentUpdatePreviewResponseInternalSchema: Schema<ConfirmShipmentContentUpdatePreviewResponse> =
  s.object<ConfirmShipmentContentUpdatePreviewResponse>(
    confirmShipmentContentUpdatePreviewResponseProperties,
    { additionalProperties: s.json() },
  );

export const confirmShipmentContentUpdatePreviewResponseSchema: Schema<ConfirmShipmentContentUpdatePreviewResponse> =
  s.lazySchema(() =>
    s.object<ConfirmShipmentContentUpdatePreviewResponse>(
      {
        ...confirmShipmentContentUpdatePreviewResponseProperties,
        operationId: s.string().check(s.minLength(36), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      },
      { additionalProperties: s.json() },
    ),
  );
