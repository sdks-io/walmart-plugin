import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  operationalConfigurationInternalSchema,
  operationalConfigurationSchema,
  type OperationalConfiguration,
} from "./operational-configuration.js";

/** Operating settings for the supply source — time zone and the processing calendar. */
export type SupplySourceConfiguration = {
  /** Time zone the supply source operates in (e.g. PST). */
  timeZone?: string;
  /**
   * Operating calendar for the supply source — which weekdays it processes orders, the daily order
   * cut-off, and one-off non-working dates.
   */
  operationalConfiguration?: OperationalConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const supplySourceConfigurationProperties: s.Shape<SupplySourceConfiguration> = {
  timeZone: s.optional(s.string()),
  operationalConfiguration: s.optional(s.lazy(() => operationalConfigurationInternalSchema)),
};

export const supplySourceConfigurationInternalSchema: Schema<SupplySourceConfiguration> =
  s.object<SupplySourceConfiguration>(supplySourceConfigurationProperties, {
    additionalProperties: s.json(),
  });

export const supplySourceConfigurationSchema: Schema<SupplySourceConfiguration> = s.lazySchema(() =>
  s.object<SupplySourceConfiguration>(
    {
      ...supplySourceConfigurationProperties,
      operationalConfiguration: s.optional(s.lazy(() => operationalConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
