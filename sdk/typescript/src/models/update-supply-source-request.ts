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

export type UpdateSupplySourceRequest = {
  /** Updated name. */
  supplySourceCode?: string;
  /** Updated custom node identifier. */
  alias?: string;
  nodeType?: string;
  /**
   * Updated status of the supply source. Known values: ACTIVE, INACTIVE. Toggling this is how an FC
   * is deactivated; there is no archived state today. No enum declared -- see the note on
   * SupplySource.status.
   */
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

const updateSupplySourceRequestProperties: s.Shape<UpdateSupplySourceRequest> = {
  supplySourceCode: s.optional(s.string()),
  alias: s.optional(s.string()),
  nodeType: s.optional(s.string()),
  status: s.optional(s.string()),
  address: s.optional(s.lazy(() => addressShippingManagementSchema)),
  configuration: s.optional(s.lazy(() => supplySourceConfigurationInternalSchema)),
};

export const updateSupplySourceRequestInternalSchema: Schema<UpdateSupplySourceRequest> =
  s.object<UpdateSupplySourceRequest>(updateSupplySourceRequestProperties, {
    additionalProperties: s.json(),
  });

export const updateSupplySourceRequestSchema: Schema<UpdateSupplySourceRequest> = s.lazySchema(() =>
  s.object<UpdateSupplySourceRequest>(
    {
      ...updateSupplySourceRequestProperties,
      configuration: s.optional(s.lazy(() => supplySourceConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
