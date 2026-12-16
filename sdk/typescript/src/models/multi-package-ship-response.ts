import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Multi-package shipment confirmation, including the number of packages accepted. */
export type MultiPackageShipResponse = {
  /** Purchase order identifier assigned by Walmart. */
  purchaseOrderId?: string;
  /** Date and time when the shipment was recorded, in ISO 8601 format. */
  shippedAt?: Date;
  /** Number of package entries accepted from the shipment request. */
  packagesAccepted?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiPackageShipResponseSchema: Schema<MultiPackageShipResponse> =
  s.object<MultiPackageShipResponse>(
    {
      purchaseOrderId: s.optional(s.string()),
      shippedAt: s.optional(s.dateTime()),
      packagesAccepted: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
