import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSupplySourceResponse = {
  /** ID of the newly created supply source. */
  supplySourceId?: string;
  /** Name of the newly created supply source. */
  supplySourceCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSupplySourceResponseSchema: Schema<CreateSupplySourceResponse> =
  s.object<CreateSupplySourceResponse>(
    {
      supplySourceId: s.optional(s.string()),
      supplySourceCode: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
