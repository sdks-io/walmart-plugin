import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonSpdTrackingItemInternalSchema,
  commonSpdTrackingItemSchema,
  type CommonSpdTrackingItem,
} from "./common-spd-tracking-item.js";

/** Contains information related to Small Parcel Delivery (SPD) shipment tracking. */
export type CommonSpdTrackingDetail = {
  /** List of Small Parcel Delivery (SPD) tracking items. */
  spdTrackingItems?: CommonSpdTrackingItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonSpdTrackingDetailProperties: s.Shape<CommonSpdTrackingDetail> = {
  spdTrackingItems: s.optional(s.array(s.lazy(() => commonSpdTrackingItemInternalSchema))),
};

export const commonSpdTrackingDetailInternalSchema: Schema<CommonSpdTrackingDetail> =
  s.object<CommonSpdTrackingDetail>(commonSpdTrackingDetailProperties, { additionalProperties: s.json() });

export const commonSpdTrackingDetailSchema: Schema<CommonSpdTrackingDetail> = s.lazySchema(() =>
  s.object<CommonSpdTrackingDetail>(
    {
      ...commonSpdTrackingDetailProperties,
      spdTrackingItems: s.optional(s.array(s.lazy(() => commonSpdTrackingItemSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
