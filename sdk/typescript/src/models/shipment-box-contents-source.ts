import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * How box contents were declared for this shipment (upstream `BoxContentsSource`). NOTE: distinct
 * vocabulary from the shared `BoxContentInformationSource` enum used on `Box` -- that schema models
 * a DIFFERENT upstream concept (box-level packing-plan input) with its own
 * `BOX_CONTENT_PROVIDED`/`MANUAL_PROCESS`/`BARCODE_2D` values; do not conflate the two.
 */
export const ShipmentBoxContentsSource = {
  _2DBarcode: "2D_BARCODE",
  None: "NONE",
} as const;
export type ShipmentBoxContentsSource =
  | (typeof ShipmentBoxContentsSource)[keyof typeof ShipmentBoxContentsSource]
  | (string & {});

export const shipmentBoxContentsSourceSchema: EnumSchema<ShipmentBoxContentsSource> =
  s.enumOf<ShipmentBoxContentsSource>(ShipmentBoxContentsSource);
