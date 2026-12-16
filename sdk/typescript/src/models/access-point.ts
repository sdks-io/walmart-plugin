import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addressMerchantFulfillmentSellerFulfilledLabelsSchema,
  type AddressMerchantFulfillmentSellerFulfilledLabels,
} from "./address-merchant-fulfillment-seller-fulfilled-labels.js";
import { typeAccessPointSchema, type TypeAccessPoint } from "./type-access-point.js";

export type AccessPoint = {
  accessPointId: string;
  name: string;
  type?: TypeAccessPoint;
  address: AddressMerchantFulfillmentSellerFulfilledLabels;
  /**
   * Per-day operating hours. Compressed shape; full DayOfWeekTimeMap fidelity tracked in a
   * follow-up PR.
   */
  operatingHours?: Record<string, unknown>;
  /** IANA timezone name (e.g. America/Los_Angeles). */
  timezone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessPointSchema: Schema<AccessPoint> = s.object<AccessPoint>(
  {
    accessPointId: s.string(),
    name: s.string(),
    type: s.optional(s.lazy(() => typeAccessPointSchema)),
    address: addressMerchantFulfillmentSellerFulfilledLabelsSchema,
    operatingHours: s.optional(s.record(s.string(), s.unknown())),
    timezone: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
