import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Summary information about a packing option. */
export type CommonPackingOptionSummary = {
  /** Identifier of a packing option. */
  packingOptionId: string;
  /** The status of a packing option. Possible values: `OFFERED`, `ACCEPTED`, `EXPIRED`. */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonPackingOptionSummaryProperties: s.Shape<CommonPackingOptionSummary> = {
  packingOptionId: s.string(),
  status: s.string(),
};

export const commonPackingOptionSummaryInternalSchema: Schema<CommonPackingOptionSummary> =
  s.object<CommonPackingOptionSummary>(commonPackingOptionSummaryProperties, {
    additionalProperties: s.json(),
  });

export const commonPackingOptionSummarySchema: Schema<CommonPackingOptionSummary> = s.lazySchema(() =>
  s.object<CommonPackingOptionSummary>(
    {
      ...commonPackingOptionSummaryProperties,
      packingOptionId: s.string().check(s.minLength(38), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      status: s.string().check(s.minLength(1), s.maxLength(1024)),
    },
    { additionalProperties: s.json() },
  ),
);
