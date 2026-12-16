import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  purchaseShipmentResponsePayloadInternalSchema,
  purchaseShipmentResponsePayloadSchema,
  type PurchaseShipmentResponsePayload,
} from "./purchase-shipment-response-payload.js";

export type PurchaseShipmentResponse = {
  payload?: PurchaseShipmentResponsePayload;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const purchaseShipmentResponseProperties: s.Shape<PurchaseShipmentResponse> = {
  payload: s.optional(s.lazy(() => purchaseShipmentResponsePayloadInternalSchema)),
};

export const purchaseShipmentResponseInternalSchema: Schema<PurchaseShipmentResponse> =
  s.object<PurchaseShipmentResponse>(purchaseShipmentResponseProperties, { additionalProperties: s.json() });

export const purchaseShipmentResponseSchema: Schema<PurchaseShipmentResponse> = s.lazySchema(() =>
  s.object<PurchaseShipmentResponse>(
    {
      ...purchaseShipmentResponseProperties,
      payload: s.optional(s.lazy(() => purchaseShipmentResponsePayloadSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
