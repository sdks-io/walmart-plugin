import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  packageDocumentDetailInternalSchema,
  packageDocumentDetailSchema,
  type PackageDocumentDetail,
} from "./package-document-detail.js";

export type PayloadGetShipmentDocumentsResponse = {
  shipmentId?: string;
  packageDocumentDetails?: PackageDocumentDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const payloadGetShipmentDocumentsResponseProperties: s.Shape<PayloadGetShipmentDocumentsResponse> = {
  shipmentId: s.optional(s.string()),
  packageDocumentDetails: s.optional(s.array(s.lazy(() => packageDocumentDetailInternalSchema))),
};

export const payloadGetShipmentDocumentsResponseInternalSchema: Schema<PayloadGetShipmentDocumentsResponse> =
  s.object<PayloadGetShipmentDocumentsResponse>(payloadGetShipmentDocumentsResponseProperties, {
    additionalProperties: s.json(),
  });

export const payloadGetShipmentDocumentsResponseSchema: Schema<PayloadGetShipmentDocumentsResponse> =
  s.lazySchema(() =>
    s.object<PayloadGetShipmentDocumentsResponse>(
      {
        ...payloadGetShipmentDocumentsResponseProperties,
        packageDocumentDetails: s.optional(s.array(s.lazy(() => packageDocumentDetailSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
