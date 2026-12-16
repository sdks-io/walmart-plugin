import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RequestedValueAddedService = {
  /** Identifier of the value-added service being requested. */
  id: string;
  /**
   * Service-specific input payload. Validated against the schema published in
   * availableValueAddedServices on the corresponding Rate. Compressed shape; full fidelity tracked
   * in a follow-up PR.
   */
  details?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestedValueAddedServiceSchema: Schema<RequestedValueAddedService> =
  s.object<RequestedValueAddedService>(
    {
      id: s.string(),
      details: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
