import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Contains input information to update LTL tracking information. */
export type CommonLtlTrackingDetailInput = {
  /** The number of the carrier shipment acknowledgement document. */
  billOfLadingNumber?: string;
  /** Number associated with the freight bill. */
  freightBillNumber: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonLtlTrackingDetailInputProperties: s.Shape<CommonLtlTrackingDetailInput> = {
  billOfLadingNumber: s.optional(s.string()),
  freightBillNumber: s.array(s.string()),
};

export const commonLtlTrackingDetailInputInternalSchema: Schema<CommonLtlTrackingDetailInput> =
  s.object<CommonLtlTrackingDetailInput>(commonLtlTrackingDetailInputProperties, {
    additionalProperties: s.json(),
  });

export const commonLtlTrackingDetailInputSchema: Schema<CommonLtlTrackingDetailInput> = s.lazySchema(() =>
  s.object<CommonLtlTrackingDetailInput>(
    {
      ...commonLtlTrackingDetailInputProperties,
      billOfLadingNumber: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
      freightBillNumber: s
        .array(s.string().check(s.minLength(1), s.maxLength(64), s.pattern("^[a-zA-Z0-9-._ ]*$")))
        .check(s.minLength(1), s.maxLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
