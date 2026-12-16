import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusShippingManagementSchema,
  type StatusShippingManagement,
} from "./status-shipping-management.js";

/** The status to set; every other setting of the supply source is kept. */
export type UpdateSupplySourceStatusRequest = {
  /** ACTIVE enables the supply source; INACTIVE disables it. */
  status: StatusShippingManagement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSupplySourceStatusRequestSchema: Schema<UpdateSupplySourceStatusRequest> =
  s.object<UpdateSupplySourceStatusRequest>(
    {
      status: statusShippingManagementSchema,
    },
    { additionalProperties: s.json() },
  );
