import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commonAddressInternalSchema, commonAddressSchema, type CommonAddress } from "./common-address.js";
import {
  commonPackingOptionSummaryInternalSchema,
  commonPackingOptionSummarySchema,
  type CommonPackingOptionSummary,
} from "./common-packing-option-summary.js";
import {
  commonPlacementOptionSummaryInternalSchema,
  commonPlacementOptionSummarySchema,
  type CommonPlacementOptionSummary,
} from "./common-placement-option-summary.js";
import {
  commonShipmentSummaryInternalSchema,
  commonShipmentSummarySchema,
  type CommonShipmentSummary,
} from "./common-shipment-summary.js";

/**
 * Inbound plan containing details of the WFS inbound workflow. `sourceAddress` is required in the
 * general case, but may be absent for an `INACTIVE` plan cancelled before submission: upstream
 * resolves it from the original create-plan request, and on the rare operational edge case where
 * that request can no longer be read, returns the plan without it rather than failing the whole
 * read.
 */
export type CommonInboundPlan = {
  /**
   * The time at which the inbound plan was created. In ISO 8601 datetime format with pattern
   * `yyyy-MM-ddTHH:mm:ssZ`.
   */
  createdAt: Date;
  /** Identifier of an inbound plan. */
  inboundPlanId: string;
  /**
   * The time at which the inbound plan was last updated. In ISO 8601 datetime format with pattern
   * `yyyy-MM-ddTHH:mm:ssZ`.
   */
  lastUpdatedAt: Date;
  /** A list of Walmart marketplace IDs. */
  marketplaceIds: string[];
  /** Human-readable name of the inbound plan. */
  name: string;
  /**
   * Packing options for the inbound plan. Populated after generation via the corresponding
   * operation.
   */
  packingOptions?: CommonPackingOptionSummary[];
  /**
   * Placement options for the inbound plan. Populated after generation via the corresponding
   * operation.
   */
  placementOptions?: CommonPlacementOptionSummary[];
  /** A list of shipment IDs for the inbound plan. Populated after `confirmPlacementOptions`. */
  shipments?: CommonShipmentSummary[];
  /** Specific details to identify a place. */
  sourceAddress: CommonAddress;
  /**
   * Current status of the inbound plan. Possible values: `ACTIVE`, `INACTIVE`, `VOIDED`, `SHIPPED`,
   * `ERRORED`. `INACTIVE` covers a plan cancelled before submission -- returned here with its real
   * status instead of a 404 once the cancellation has completed.
   */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonInboundPlanProperties: s.Shape<CommonInboundPlan> = {
  createdAt: s.dateTime(),
  inboundPlanId: s.string(),
  lastUpdatedAt: s.dateTime(),
  marketplaceIds: s.array(s.string()),
  name: s.string(),
  packingOptions: s.optional(s.array(s.lazy(() => commonPackingOptionSummaryInternalSchema))),
  placementOptions: s.optional(s.array(s.lazy(() => commonPlacementOptionSummaryInternalSchema))),
  shipments: s.optional(s.array(s.lazy(() => commonShipmentSummaryInternalSchema))),
  sourceAddress: commonAddressInternalSchema,
  status: s.string(),
};

export const commonInboundPlanInternalSchema: Schema<CommonInboundPlan> = s.object<CommonInboundPlan>(
  commonInboundPlanProperties,
  { additionalProperties: s.json() },
);

export const commonInboundPlanSchema: Schema<CommonInboundPlan> = s.lazySchema(() =>
  s.object<CommonInboundPlan>(
    {
      ...commonInboundPlanProperties,
      inboundPlanId: s.string().check(s.minLength(38), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      marketplaceIds: s.array(s.string().check(s.minLength(1), s.maxLength(20))),
      packingOptions: s.optional(s.array(s.lazy(() => commonPackingOptionSummarySchema))),
      placementOptions: s.optional(s.array(s.lazy(() => commonPlacementOptionSummarySchema))),
      shipments: s.optional(s.array(s.lazy(() => commonShipmentSummarySchema))),
      sourceAddress: commonAddressSchema,
      status: s.string().check(s.minLength(1), s.maxLength(1024)),
    },
    { additionalProperties: s.json() },
  ),
);
