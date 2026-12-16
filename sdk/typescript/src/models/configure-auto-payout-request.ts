import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConfigureAutoPayoutRequest = {
  /** true to enable automatic payouts; false to disable */
  enabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configureAutoPayoutRequestSchema: Schema<ConfigureAutoPayoutRequest> =
  s.object<ConfigureAutoPayoutRequest>(
    {
      enabled: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
