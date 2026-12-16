import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonIncentiveInternalSchema,
  commonIncentiveSchema,
  type CommonIncentive,
} from "./common-incentive.js";

/**
 * Contains information pertaining to the placement of the contents of an inbound plan and the
 * related costs.
 */
export type CommonPlacementOption = {
  /** Discount for the offered option. */
  discounts: CommonIncentive[];
  /**
   * The expiration date of the placement option. In ISO 8601 datetime format with pattern
   * `yyyy-MM-ddTHH:mm:ss.sssZ`.
   */
  expiration?: Date;
  /** The fee for the offered option. */
  fees: CommonIncentive[];
  /**
   * The identifier of a placement option. A placement option represents the shipment splits and
   * destinations of SKUs.
   */
  placementOptionId: string;
  /** Shipment IDs. */
  shipmentIds: string[];
  /** The status of a placement option. Possible values: `OFFERED`, `ACCEPTED`, `EXPIRED`. */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonPlacementOptionProperties: s.Shape<CommonPlacementOption> = {
  discounts: s.array(s.lazy(() => commonIncentiveInternalSchema)),
  expiration: s.optional(s.dateTime()),
  fees: s.array(s.lazy(() => commonIncentiveInternalSchema)),
  placementOptionId: s.string(),
  shipmentIds: s.array(s.string()),
  status: s.string(),
};

export const commonPlacementOptionInternalSchema: Schema<CommonPlacementOption> =
  s.object<CommonPlacementOption>(commonPlacementOptionProperties, { additionalProperties: s.json() });

export const commonPlacementOptionSchema: Schema<CommonPlacementOption> = s.lazySchema(() =>
  s.object<CommonPlacementOption>(
    {
      ...commonPlacementOptionProperties,
      discounts: s.array(s.lazy(() => commonIncentiveSchema)),
      fees: s.array(s.lazy(() => commonIncentiveSchema)),
      placementOptionId: s.string().check(s.minLength(1), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      shipmentIds: s.array(s.string().check(s.minLength(38), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$"))),
      status: s.string().check(s.minLength(1), s.maxLength(1024)),
    },
    { additionalProperties: s.json() },
  ),
);
