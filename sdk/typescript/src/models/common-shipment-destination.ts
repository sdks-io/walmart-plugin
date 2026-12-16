import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commonAddressInternalSchema, commonAddressSchema, type CommonAddress } from "./common-address.js";

/** The Walmart Ship Node address and warehouse ID. */
export type CommonShipmentDestination = {
  /** Specific details to identify a place. */
  address?: CommonAddress;
  /**
   * The type of destination for this shipment. Possible values: `WFS_FC`, `WFS_ICC`. (aligned with
   * the Inbound Order Workflow upstream vocabulary)
   */
  destinationType: string;
  /**
   * The Ship Node that the shipment should be sent to. This can be empty if the destination type is
   * `WALMART_OPTIMIZED`.
   */
  warehouseId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonShipmentDestinationProperties: s.Shape<CommonShipmentDestination> = {
  address: s.optional(s.lazy(() => commonAddressInternalSchema)),
  destinationType: s.string(),
  warehouseId: s.optional(s.string()),
};

export const commonShipmentDestinationInternalSchema: Schema<CommonShipmentDestination> =
  s.object<CommonShipmentDestination>(commonShipmentDestinationProperties, {
    additionalProperties: s.json(),
  });

export const commonShipmentDestinationSchema: Schema<CommonShipmentDestination> = s.lazySchema(() =>
  s.object<CommonShipmentDestination>(
    {
      ...commonShipmentDestinationProperties,
      address: s.optional(s.lazy(() => commonAddressSchema)),
      destinationType: s.string().check(s.minLength(1), s.maxLength(1024)),
      warehouseId: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
    },
    { additionalProperties: s.json() },
  ),
);
