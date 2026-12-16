import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonLtlTrackingDetailInputInternalSchema,
  commonLtlTrackingDetailInputSchema,
  type CommonLtlTrackingDetailInput,
} from "./common-ltl-tracking-detail-input.js";
import {
  commonSpdTrackingDetailInputInternalSchema,
  commonSpdTrackingDetailInputSchema,
  type CommonSpdTrackingDetailInput,
} from "./common-spd-tracking-detail-input.js";

/** Tracking information input for LTL and SPD shipments. */
export type CommonTrackingDetailsInput = {
  /** Contains input information to update LTL tracking information. */
  ltlTrackingDetail?: CommonLtlTrackingDetailInput;
  /** Contains input information to update SPD tracking information. */
  spdTrackingDetail?: CommonSpdTrackingDetailInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonTrackingDetailsInputProperties: s.Shape<CommonTrackingDetailsInput> = {
  ltlTrackingDetail: s.optional(s.lazy(() => commonLtlTrackingDetailInputInternalSchema)),
  spdTrackingDetail: s.optional(s.lazy(() => commonSpdTrackingDetailInputInternalSchema)),
};

export const commonTrackingDetailsInputInternalSchema: Schema<CommonTrackingDetailsInput> =
  s.object<CommonTrackingDetailsInput>(commonTrackingDetailsInputProperties, {
    additionalProperties: s.json(),
  });

export const commonTrackingDetailsInputSchema: Schema<CommonTrackingDetailsInput> = s.lazySchema(() =>
  s.object<CommonTrackingDetailsInput>(
    {
      ...commonTrackingDetailsInputProperties,
      ltlTrackingDetail: s.optional(s.lazy(() => commonLtlTrackingDetailInputSchema)),
      spdTrackingDetail: s.optional(s.lazy(() => commonSpdTrackingDetailInputSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
