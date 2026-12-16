import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  refundOrderLineInternalSchema,
  refundOrderLineSchema,
  type RefundOrderLine,
} from "./refund-order-line.js";

/** Order lines and amounts to refund. */
export type RefundOrderLinesRequest = {
  /** Order lines for which refunds are requested. */
  orderLines: RefundOrderLine[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const refundOrderLinesRequestProperties: s.Shape<RefundOrderLinesRequest> = {
  orderLines: s.array(s.lazy(() => refundOrderLineInternalSchema)),
};

export const refundOrderLinesRequestInternalSchema: Schema<RefundOrderLinesRequest> =
  s.object<RefundOrderLinesRequest>(refundOrderLinesRequestProperties, { additionalProperties: s.json() });

export const refundOrderLinesRequestSchema: Schema<RefundOrderLinesRequest> = s.lazySchema(() =>
  s.object<RefundOrderLinesRequest>(
    {
      ...refundOrderLinesRequestProperties,
      orderLines: s.array(s.lazy(() => refundOrderLineSchema)).check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
