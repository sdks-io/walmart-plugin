import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Contains information related to Less-Than-Truckload (LTL) shipment tracking. */
export type CommonLtlTrackingDetail = {
  /** The number of the carrier shipment acknowledgement document. */
  billOfLadingNumber?: string;
  /** The number associated with the freight bill. */
  freightBillNumber?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonLtlTrackingDetailProperties: s.Shape<CommonLtlTrackingDetail> = {
  billOfLadingNumber: s.optional(s.string()),
  freightBillNumber: s.optional(s.array(s.string())),
};

export const commonLtlTrackingDetailInternalSchema: Schema<CommonLtlTrackingDetail> =
  s.object<CommonLtlTrackingDetail>(commonLtlTrackingDetailProperties, { additionalProperties: s.json() });

export const commonLtlTrackingDetailSchema: Schema<CommonLtlTrackingDetail> = s.lazySchema(() =>
  s.object<CommonLtlTrackingDetail>(
    {
      ...commonLtlTrackingDetailProperties,
      billOfLadingNumber: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
      freightBillNumber: s.optional(
        s.array(s.string().check(s.minLength(1), s.maxLength(64), s.pattern("^[a-zA-Z0-9-._ ]*$"))),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
