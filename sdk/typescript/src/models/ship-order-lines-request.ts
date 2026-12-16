import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shipOrderLineSchema, type ShipOrderLine } from "./ship-order-line.js";

/** Order lines and tracking information for a shipment. */
export type ShipOrderLinesRequest = {
  /** Order lines included in the shipment. */
  orderLines: ShipOrderLine[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shipOrderLinesRequestSchema: Schema<ShipOrderLinesRequest> = s.object<ShipOrderLinesRequest>(
  {
    orderLines: s.array(s.lazy(() => shipOrderLineSchema)),
  },
  { additionalProperties: s.json() },
);
