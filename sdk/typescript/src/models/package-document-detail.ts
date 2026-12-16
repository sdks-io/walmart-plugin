import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { carrierShippingSchema, type CarrierShipping } from "./carrier-shipping.js";
import { moneySchema, type Money } from "./money.js";
import { packageDocumentSchema, type PackageDocument } from "./package-document.js";
import { serviceSchema, type Service } from "./service.js";

export type PackageDocumentDetail = {
  packageClientReferenceId: string;
  packageDocuments: PackageDocument[];
  trackingId?: string;
  carrier?: CarrierShipping;
  service?: Service;
  /**
   * Carrier-hosted tracking page URL for this package, when the carrier/upstream provides one.
   * Absent for carriers or upstream responses that don't surface a tracking URL.
   */
  trackingUrl?: string;
  /** Canonical monetary amount (string value + ISO 4217 currency code). */
  actualCharge?: Money;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const packageDocumentDetailProperties: s.Shape<PackageDocumentDetail> = {
  packageClientReferenceId: s.string(),
  packageDocuments: s.array(s.lazy(() => packageDocumentSchema)),
  trackingId: s.optional(s.string()),
  carrier: s.optional(s.lazy(() => carrierShippingSchema)),
  service: s.optional(s.lazy(() => serviceSchema)),
  trackingUrl: s.optional(s.string()),
  actualCharge: s.optional(s.lazy(() => moneySchema)),
};

export const packageDocumentDetailInternalSchema: Schema<PackageDocumentDetail> =
  s.object<PackageDocumentDetail>(packageDocumentDetailProperties, { additionalProperties: s.json() });

export const packageDocumentDetailSchema: Schema<PackageDocumentDetail> = s.lazySchema(() =>
  s.object<PackageDocumentDetail>(
    {
      ...packageDocumentDetailProperties,
      trackingUrl: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
