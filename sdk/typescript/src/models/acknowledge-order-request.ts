import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { acknowledgeOrderLineSchema, type AcknowledgeOrderLine } from "./acknowledge-order-line.js";

/** Order lines to acknowledge. */
export type AcknowledgeOrderRequest = {
  /** Order lines to acknowledge. */
  orderLines: AcknowledgeOrderLine[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acknowledgeOrderRequestSchema: Schema<AcknowledgeOrderRequest> =
  s.object<AcknowledgeOrderRequest>(
    {
      orderLines: s.array(s.lazy(() => acknowledgeOrderLineSchema)),
    },
    { additionalProperties: s.json() },
  );
