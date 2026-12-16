import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addressShippingManagementSchema,
  type AddressShippingManagement,
} from "./address-shipping-management.js";
import {
  supplySourceConfigurationInternalSchema,
  supplySourceConfigurationSchema,
  type SupplySourceConfiguration,
} from "./supply-source-configuration.js";

export type CreateSupplySourceRequest = {
  /** Human-readable name for the new supply source. */
  supplySourceCode: string;
  /** Custom node identifier. */
  alias?: string;
  /** Type of node (e.g. ThreePL, DropShip). */
  nodeType?: string;
  /**
   * Initial status of the supply source. Known values: ACTIVE, INACTIVE. No enum declared -- see
   * the note on SupplySource.status.
   */
  status?: string;
  /**
   * A postal address. Canonical shared shape -- see com.walmart.seller.core.model.Address's Javadoc
   * (seller-api-core) for the full rationale and per-field examples.
   */
  address: AddressShippingManagement;
  /** Operating settings for the supply source — time zone and the processing calendar. */
  configuration?: SupplySourceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createSupplySourceRequestProperties: s.Shape<CreateSupplySourceRequest> = {
  supplySourceCode: s.string(),
  alias: s.optional(s.string()),
  nodeType: s.optional(s.string()),
  status: s.optional(s.string()),
  address: addressShippingManagementSchema,
  configuration: s.optional(s.lazy(() => supplySourceConfigurationInternalSchema)),
};

export const createSupplySourceRequestInternalSchema: Schema<CreateSupplySourceRequest> =
  s.object<CreateSupplySourceRequest>(createSupplySourceRequestProperties, {
    additionalProperties: s.json(),
  });

export const createSupplySourceRequestSchema: Schema<CreateSupplySourceRequest> = s.lazySchema(() =>
  s.object<CreateSupplySourceRequest>(
    {
      ...createSupplySourceRequestProperties,
      configuration: s.optional(s.lazy(() => supplySourceConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
