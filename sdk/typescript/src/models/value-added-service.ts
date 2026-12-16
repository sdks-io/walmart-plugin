import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Additional service associated with an order’s regulated delivery requirements. */
export type ValueAddedService = {
  /** Identifier for the value-added service, such as `ADULT_SIGNATURE`. */
  code: string;
  /** Human-readable description of the service. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const valueAddedServiceSchema: Schema<ValueAddedService> = s.object<ValueAddedService>(
  {
    code: s.string(),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
