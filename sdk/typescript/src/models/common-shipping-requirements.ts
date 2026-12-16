import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The possible shipping modes for the packing option for a given shipping solution. */
export type CommonShippingRequirements = {
  /** Available shipment modes for this shipping program. */
  modes: string[];
  /**
   * Shipping program for the option. Can be: `WALMART_PREFERRED_CARRIER`, `USE_YOUR_OWN_CARRIER`.
   */
  solution: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonShippingRequirementsProperties: s.Shape<CommonShippingRequirements> = {
  modes: s.array(s.string()),
  solution: s.string(),
};

export const commonShippingRequirementsInternalSchema: Schema<CommonShippingRequirements> =
  s.object<CommonShippingRequirements>(commonShippingRequirementsProperties, {
    additionalProperties: s.json(),
  });

export const commonShippingRequirementsSchema: Schema<CommonShippingRequirements> = s.lazySchema(() =>
  s.object<CommonShippingRequirements>(
    {
      ...commonShippingRequirementsProperties,
      modes: s.array(s.string().check(s.minLength(1), s.maxLength(1024), s.pattern("^[a-zA-Z0-9-._ ]*$"))),
      solution: s.string().check(s.minLength(1), s.maxLength(1024)),
    },
    { additionalProperties: s.json() },
  ),
);
