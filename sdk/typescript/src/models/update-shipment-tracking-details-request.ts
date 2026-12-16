import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonTrackingDetailsInputInternalSchema,
  commonTrackingDetailsInputSchema,
  type CommonTrackingDetailsInput,
} from "./common-tracking-details-input.js";

/** The `updateShipmentTrackingDetails` request. */
export type UpdateShipmentTrackingDetailsRequest = {
  /** Tracking information input for LTL and SPD shipments. */
  trackingDetails: CommonTrackingDetailsInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateShipmentTrackingDetailsRequestProperties: s.Shape<UpdateShipmentTrackingDetailsRequest> = {
  trackingDetails: commonTrackingDetailsInputInternalSchema,
};

export const updateShipmentTrackingDetailsRequestInternalSchema: Schema<UpdateShipmentTrackingDetailsRequest> =
  s.object<UpdateShipmentTrackingDetailsRequest>(updateShipmentTrackingDetailsRequestProperties, {
    additionalProperties: s.json(),
  });

export const updateShipmentTrackingDetailsRequestSchema: Schema<UpdateShipmentTrackingDetailsRequest> =
  s.lazySchema(() =>
    s.object<UpdateShipmentTrackingDetailsRequest>(
      {
        ...updateShipmentTrackingDetailsRequestProperties,
        trackingDetails: commonTrackingDetailsInputSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
