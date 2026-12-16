import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonIncentiveInternalSchema,
  commonIncentiveSchema,
  type CommonIncentive,
} from "./common-incentive.js";
import {
  commonPackingConfigurationInternalSchema,
  commonPackingConfigurationSchema,
  type CommonPackingConfiguration,
} from "./common-packing-configuration.js";
import {
  commonShippingConfigurationInternalSchema,
  commonShippingConfigurationSchema,
  type CommonShippingConfiguration,
} from "./common-shipping-configuration.js";

/**
 * A packing option contains a set of pack groups plus additional information such as any discounts
 * or fees.
 */
export type CommonPackingOption = {
  /** Discount for the offered option. */
  discounts: CommonIncentive[];
  /**
   * The time at which this packing option is no longer valid. In ISO 8601 datetime format with
   * pattern `yyyy-MM-ddTHH:mm:ss.sssZ`.
   */
  expiration?: Date;
  /** Fee for the offered option. */
  fees: CommonIncentive[];
  /** Packing group IDs. */
  packingGroups: string[];
  /** Identifier of a packing option. */
  packingOptionId: string;
  /** The status of the packing option. Possible values: `OFFERED`, `ACCEPTED`, `EXPIRED`. */
  status: string;
  /** A list of possible configurations for this option. */
  supportedConfigurations: CommonPackingConfiguration[];
  /** List of supported shipping modes. */
  supportedShippingConfigurations: CommonShippingConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonPackingOptionProperties: s.Shape<CommonPackingOption> = {
  discounts: s.array(s.lazy(() => commonIncentiveInternalSchema)),
  expiration: s.optional(s.dateTime()),
  fees: s.array(s.lazy(() => commonIncentiveInternalSchema)),
  packingGroups: s.array(s.string()),
  packingOptionId: s.string(),
  status: s.string(),
  supportedConfigurations: s.array(s.lazy(() => commonPackingConfigurationInternalSchema)),
  supportedShippingConfigurations: s.array(s.lazy(() => commonShippingConfigurationInternalSchema)),
};

export const commonPackingOptionInternalSchema: Schema<CommonPackingOption> = s.object<CommonPackingOption>(
  commonPackingOptionProperties,
  { additionalProperties: s.json() },
);

export const commonPackingOptionSchema: Schema<CommonPackingOption> = s.lazySchema(() =>
  s.object<CommonPackingOption>(
    {
      ...commonPackingOptionProperties,
      discounts: s.array(s.lazy(() => commonIncentiveSchema)),
      fees: s.array(s.lazy(() => commonIncentiveSchema)),
      packingGroups: s.array(
        s.string().check(s.minLength(38), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      ),
      packingOptionId: s.string().check(s.minLength(38), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      status: s.string().check(s.minLength(1), s.maxLength(1024)),
      supportedConfigurations: s.array(s.lazy(() => commonPackingConfigurationSchema)),
      supportedShippingConfigurations: s.array(s.lazy(() => commonShippingConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
