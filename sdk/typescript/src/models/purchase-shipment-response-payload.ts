import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  packageDocumentDetailInternalSchema,
  packageDocumentDetailSchema,
  type PackageDocumentDetail,
} from "./package-document-detail.js";
import { promiseSchema, type Promise } from "./promise.js";

export type PurchaseShipmentResponsePayload = {
  shipmentId?: string;
  packageDocumentDetails?: PackageDocumentDetail[];
  promise?: Promise;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const purchaseShipmentResponsePayloadProperties: s.Shape<PurchaseShipmentResponsePayload> = {
  shipmentId: s.optional(s.string()),
  packageDocumentDetails: s.optional(s.array(s.lazy(() => packageDocumentDetailInternalSchema))),
  promise: s.optional(s.lazy(() => promiseSchema)),
};

export const purchaseShipmentResponsePayloadInternalSchema: Schema<PurchaseShipmentResponsePayload> =
  s.object<PurchaseShipmentResponsePayload>(purchaseShipmentResponsePayloadProperties, {
    additionalProperties: s.json(),
  });

export const purchaseShipmentResponsePayloadSchema: Schema<PurchaseShipmentResponsePayload> = s.lazySchema(
  () =>
    s.object<PurchaseShipmentResponsePayload>(
      {
        ...purchaseShipmentResponsePayloadProperties,
        packageDocumentDetails: s.optional(s.array(s.lazy(() => packageDocumentDetailSchema))),
      },
      { additionalProperties: s.json() },
    ),
);
