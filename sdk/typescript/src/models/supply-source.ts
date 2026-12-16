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

export type SupplySource = {
  /** Unique identifier for the supply source. */
  supplySourceId?: string;
  /** Human-readable code for the supply source. */
  supplySourceCode?: string;
  /** Custom alias for the supply source. */
  alias?: string;
  /** Type of node. Known values today: PHYSICAL, VIRTUAL, 3PL. */
  nodeType?: string;
  /** Current status of the supply source. Known values today: ACTIVE, INACTIVE. */
  status?: string;
  /**
   * A postal address. Canonical shared shape -- see com.walmart.seller.core.model.Address's Javadoc
   * (seller-api-core) for the full rationale and per-field examples.
   */
  address?: AddressShippingManagement;
  /** Operating settings for the supply source — time zone and the processing calendar. */
  configuration?: SupplySourceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const supplySourceProperties: s.Shape<SupplySource> = {
  supplySourceId: s.optional(s.string()),
  supplySourceCode: s.optional(s.string()),
  alias: s.optional(s.string()),
  nodeType: s.optional(s.string()),
  status: s.optional(s.string()),
  address: s.optional(s.lazy(() => addressShippingManagementSchema)),
  configuration: s.optional(s.lazy(() => supplySourceConfigurationInternalSchema)),
};

export const supplySourceInternalSchema: Schema<SupplySource> = s.object<SupplySource>(
  supplySourceProperties,
  { additionalProperties: s.json() },
);

export const supplySourceSchema: Schema<SupplySource> = s.lazySchema(() =>
  s.object<SupplySource>(
    {
      ...supplySourceProperties,
      configuration: s.optional(s.lazy(() => supplySourceConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
