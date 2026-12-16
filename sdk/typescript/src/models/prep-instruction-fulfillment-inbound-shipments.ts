import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of preparation required. Possible values: BAG, TAPE, WRAP, LABEL. */
export const PrepInstructionFulfillmentInboundShipments = {
  Bag: "BAG",
  Tape: "TAPE",
  Wrap: "WRAP",
  Label: "LABEL",
} as const;
export type PrepInstructionFulfillmentInboundShipments =
  | (typeof PrepInstructionFulfillmentInboundShipments)[keyof typeof PrepInstructionFulfillmentInboundShipments]
  | (string & {});

export const prepInstructionFulfillmentInboundShipmentsSchema: EnumSchema<PrepInstructionFulfillmentInboundShipments> =
  s.enumOf<PrepInstructionFulfillmentInboundShipments>(PrepInstructionFulfillmentInboundShipments);
