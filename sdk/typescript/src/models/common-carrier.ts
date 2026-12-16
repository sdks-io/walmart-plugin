import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The carrier for the inbound shipment. */
export type CommonCarrier = {
  /** The carrier code. For example, USPS or DHLEX. */
  alphaCode?: string;
  /** The name of the carrier. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonCarrierProperties: s.Shape<CommonCarrier> = {
  alphaCode: s.optional(s.string()),
  name: s.optional(s.string()),
};

export const commonCarrierInternalSchema: Schema<CommonCarrier> = s.object<CommonCarrier>(
  commonCarrierProperties,
  { additionalProperties: s.json() },
);

export const commonCarrierSchema: Schema<CommonCarrier> = s.lazySchema(() =>
  s.object<CommonCarrier>(
    {
      ...commonCarrierProperties,
      alphaCode: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
      name: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
    },
    { additionalProperties: s.json() },
  ),
);
