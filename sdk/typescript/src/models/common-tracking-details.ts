import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonLtlTrackingDetailInternalSchema,
  commonLtlTrackingDetailSchema,
  type CommonLtlTrackingDetail,
} from "./common-ltl-tracking-detail.js";
import {
  commonSpdTrackingDetailInternalSchema,
  commonSpdTrackingDetailSchema,
  type CommonSpdTrackingDetail,
} from "./common-spd-tracking-detail.js";

/** Tracking information for LTL and SPD shipments. */
export type CommonTrackingDetails = {
  /** Contains information related to Less-Than-Truckload (LTL) shipment tracking. */
  ltlTrackingDetail?: CommonLtlTrackingDetail;
  /** Contains information related to Small Parcel Delivery (SPD) shipment tracking. */
  spdTrackingDetail?: CommonSpdTrackingDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonTrackingDetailsProperties: s.Shape<CommonTrackingDetails> = {
  ltlTrackingDetail: s.optional(s.lazy(() => commonLtlTrackingDetailInternalSchema)),
  spdTrackingDetail: s.optional(s.lazy(() => commonSpdTrackingDetailInternalSchema)),
};

export const commonTrackingDetailsInternalSchema: Schema<CommonTrackingDetails> =
  s.object<CommonTrackingDetails>(commonTrackingDetailsProperties, { additionalProperties: s.json() });

export const commonTrackingDetailsSchema: Schema<CommonTrackingDetails> = s.lazySchema(() =>
  s.object<CommonTrackingDetails>(
    {
      ...commonTrackingDetailsProperties,
      ltlTrackingDetail: s.optional(s.lazy(() => commonLtlTrackingDetailSchema)),
      spdTrackingDetail: s.optional(s.lazy(() => commonSpdTrackingDetailSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
