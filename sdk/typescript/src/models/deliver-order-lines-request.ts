import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliverOrderLineSchema, type DeliverOrderLine } from "./deliver-order-line.js";

/** Order lines to mark as delivered. */
export type DeliverOrderLinesRequest = {
  orderLines: DeliverOrderLine[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const deliverOrderLinesRequestProperties: s.Shape<DeliverOrderLinesRequest> = {
  orderLines: s.array(s.lazy(() => deliverOrderLineSchema)),
};

export const deliverOrderLinesRequestInternalSchema: Schema<DeliverOrderLinesRequest> =
  s.object<DeliverOrderLinesRequest>(deliverOrderLinesRequestProperties, { additionalProperties: s.json() });

export const deliverOrderLinesRequestSchema: Schema<DeliverOrderLinesRequest> = s.lazySchema(() =>
  s.object<DeliverOrderLinesRequest>(
    {
      ...deliverOrderLinesRequestProperties,
      orderLines: s.array(s.lazy(() => deliverOrderLineSchema)).check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
