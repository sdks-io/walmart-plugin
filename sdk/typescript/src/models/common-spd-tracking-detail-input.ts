import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonSpdTrackingItemInputInternalSchema,
  commonSpdTrackingItemInputSchema,
  type CommonSpdTrackingItemInput,
} from "./common-spd-tracking-item-input.js";

/** Contains input information to update SPD tracking information. */
export type CommonSpdTrackingDetailInput = {
  /** List of Small Parcel Delivery (SPD) tracking items input. */
  spdTrackingItems: CommonSpdTrackingItemInput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonSpdTrackingDetailInputProperties: s.Shape<CommonSpdTrackingDetailInput> = {
  spdTrackingItems: s.array(s.lazy(() => commonSpdTrackingItemInputInternalSchema)),
};

export const commonSpdTrackingDetailInputInternalSchema: Schema<CommonSpdTrackingDetailInput> =
  s.object<CommonSpdTrackingDetailInput>(commonSpdTrackingDetailInputProperties, {
    additionalProperties: s.json(),
  });

export const commonSpdTrackingDetailInputSchema: Schema<CommonSpdTrackingDetailInput> = s.lazySchema(() =>
  s.object<CommonSpdTrackingDetailInput>(
    {
      ...commonSpdTrackingDetailInputProperties,
      spdTrackingItems: s.array(s.lazy(() => commonSpdTrackingItemInputSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
