import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cancelOrderLineSchema, type CancelOrderLine } from "./cancel-order-line.js";

/** Order lines to cancel and associated reasons. */
export type CancelOrderLinesRequest = {
  /** Order lines to cancel. */
  orderLines: CancelOrderLine[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelOrderLinesRequestSchema: Schema<CancelOrderLinesRequest> =
  s.object<CancelOrderLinesRequest>(
    {
      orderLines: s.array(s.lazy(() => cancelOrderLineSchema)),
    },
    { additionalProperties: s.json() },
  );
