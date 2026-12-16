import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonAddressInputInternalSchema,
  commonAddressInputSchema,
  type CommonAddressInput,
} from "./common-address-input.js";
import {
  commonItemInputInternalSchema,
  commonItemInputSchema,
  type CommonItemInput,
} from "./common-item-input.js";

/** Request to create an inbound plan for shipping items to Walmart fulfillment centers. */
export type CreateInboundPlanRequest = {
  /**
   * Walmart Marketplace identifiers for the destination of the planned shipment. Only one
   * marketplace can be specified.
   */
  destinationMarketplaces: string[];
  /** Items to include in the inbound plan. */
  items: CommonItemInput[];
  /** Human-readable name for the inbound plan. If omitted, a default name is assigned. */
  name?: string;
  /** Specific details to identify a place (input variant — phone required). */
  sourceAddress: CommonAddressInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createInboundPlanRequestProperties: s.Shape<CreateInboundPlanRequest> = {
  destinationMarketplaces: s.array(s.string()),
  items: s.array(s.lazy(() => commonItemInputInternalSchema)),
  name: s.optional(s.string()),
  sourceAddress: commonAddressInputInternalSchema,
};

export const createInboundPlanRequestInternalSchema: Schema<CreateInboundPlanRequest> =
  s.object<CreateInboundPlanRequest>(createInboundPlanRequestProperties, { additionalProperties: s.json() });

export const createInboundPlanRequestSchema: Schema<CreateInboundPlanRequest> = s.lazySchema(() =>
  s.object<CreateInboundPlanRequest>(
    {
      ...createInboundPlanRequestProperties,
      destinationMarketplaces: s
        .array(s.string().check(s.minLength(1), s.maxLength(20)))
        .check(s.minLength(1), s.maxLength(1)),
      items: s.array(s.lazy(() => commonItemInputSchema)).check(s.minLength(1), s.maxLength(2000)),
      name: s.optional(s.string().check(s.minLength(1), s.maxLength(40))),
      sourceAddress: commonAddressInputSchema,
    },
    { additionalProperties: s.json() },
  ),
);
