import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonBoxContentInformationSourceSchema,
  type CommonBoxContentInformationSource,
} from "./common-box-content-information-source.js";
import {
  commonBoxRequirementsInternalSchema,
  commonBoxRequirementsSchema,
  type CommonBoxRequirements,
} from "./common-box-requirements.js";
import {
  commonShippingRequirementsInternalSchema,
  commonShippingRequirementsSchema,
  type CommonShippingRequirements,
} from "./common-shipping-requirements.js";

/** A way to configure this packing option. */
export type CommonPackingConfiguration = {
  /** The box content information sources that are allowed. */
  boxPackingMethods?: CommonBoxContentInformationSource[];
  /** The requirements for a box in the packing option. */
  boxRequirements?: CommonBoxRequirements;
  /** A list of supported shipping requirements for this packing configuration. */
  shippingRequirements?: CommonShippingRequirements[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonPackingConfigurationProperties: s.Shape<CommonPackingConfiguration> = {
  boxPackingMethods: s.optional(s.array(s.lazy(() => commonBoxContentInformationSourceSchema))),
  boxRequirements: s.optional(s.lazy(() => commonBoxRequirementsInternalSchema)),
  shippingRequirements: s.optional(s.array(s.lazy(() => commonShippingRequirementsInternalSchema))),
};

export const commonPackingConfigurationInternalSchema: Schema<CommonPackingConfiguration> =
  s.object<CommonPackingConfiguration>(commonPackingConfigurationProperties, {
    additionalProperties: s.json(),
  });

export const commonPackingConfigurationSchema: Schema<CommonPackingConfiguration> = s.lazySchema(() =>
  s.object<CommonPackingConfiguration>(
    {
      ...commonPackingConfigurationProperties,
      boxRequirements: s.optional(s.lazy(() => commonBoxRequirementsSchema)),
      shippingRequirements: s.optional(s.array(s.lazy(() => commonShippingRequirementsSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
