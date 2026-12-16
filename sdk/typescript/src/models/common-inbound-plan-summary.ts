import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commonAddressInternalSchema, commonAddressSchema, type CommonAddress } from "./common-address.js";

/** A light-weight inbound plan. */
export type CommonInboundPlanSummary = {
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
  /** A list of Walmart marketplace IDs associated with this inbound plan. */
  marketplaceIds: string[];
  /** Human-readable name of the inbound plan. */
  name: string;
  /** Specific details to identify a place. */
  sourceAddress: CommonAddress;
  /**
   * The current status of the inbound plan. Possible values: `ACTIVE`, `INACTIVE`, `VOIDED`,
   * `SHIPPED`, `ERRORED`. `INACTIVE` covers a plan cancelled before submission -- returned here
   * with its real status instead of a 404 once the cancellation has completed.
   */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonInboundPlanSummaryProperties: s.Shape<CommonInboundPlanSummary> = {
  createdAt: s.dateTime(),
  inboundPlanId: s.string(),
  lastUpdatedAt: s.dateTime(),
  marketplaceIds: s.array(s.string()),
  name: s.string(),
  sourceAddress: commonAddressInternalSchema,
  status: s.string(),
};

export const commonInboundPlanSummaryInternalSchema: Schema<CommonInboundPlanSummary> =
  s.object<CommonInboundPlanSummary>(commonInboundPlanSummaryProperties, { additionalProperties: s.json() });

export const commonInboundPlanSummarySchema: Schema<CommonInboundPlanSummary> = s.lazySchema(() =>
  s.object<CommonInboundPlanSummary>(
    {
      ...commonInboundPlanSummaryProperties,
      inboundPlanId: s.string().check(s.minLength(38), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      marketplaceIds: s.array(s.string().check(s.minLength(1), s.maxLength(20))),
      sourceAddress: commonAddressSchema,
      status: s.string().check(s.minLength(1), s.maxLength(1024)),
    },
    { additionalProperties: s.json() },
  ),
);
