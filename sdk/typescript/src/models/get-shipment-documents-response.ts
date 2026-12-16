import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  payloadGetShipmentDocumentsResponseInternalSchema,
  payloadGetShipmentDocumentsResponseSchema,
  type PayloadGetShipmentDocumentsResponse,
} from "./payload-get-shipment-documents-response.js";

export type GetShipmentDocumentsResponse = {
  payload?: PayloadGetShipmentDocumentsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getShipmentDocumentsResponseProperties: s.Shape<GetShipmentDocumentsResponse> = {
  payload: s.optional(s.lazy(() => payloadGetShipmentDocumentsResponseInternalSchema)),
};

export const getShipmentDocumentsResponseInternalSchema: Schema<GetShipmentDocumentsResponse> =
  s.object<GetShipmentDocumentsResponse>(getShipmentDocumentsResponseProperties, {
    additionalProperties: s.json(),
  });

export const getShipmentDocumentsResponseSchema: Schema<GetShipmentDocumentsResponse> = s.lazySchema(() =>
  s.object<GetShipmentDocumentsResponse>(
    {
      ...getShipmentDocumentsResponseProperties,
      payload: s.optional(s.lazy(() => payloadGetShipmentDocumentsResponseSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
