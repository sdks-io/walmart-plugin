import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Summary information about a placement option. */
export type CommonPlacementOptionSummary = {
  /** The identifier of a placement option. */
  placementOptionId: string;
  /** The status of a placement option. Possible values: `OFFERED`, `ACCEPTED`. */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonPlacementOptionSummaryProperties: s.Shape<CommonPlacementOptionSummary> = {
  placementOptionId: s.string(),
  status: s.string(),
};

export const commonPlacementOptionSummaryInternalSchema: Schema<CommonPlacementOptionSummary> =
  s.object<CommonPlacementOptionSummary>(commonPlacementOptionSummaryProperties, {
    additionalProperties: s.json(),
  });

export const commonPlacementOptionSummarySchema: Schema<CommonPlacementOptionSummary> = s.lazySchema(() =>
  s.object<CommonPlacementOptionSummary>(
    {
      ...commonPlacementOptionSummaryProperties,
      placementOptionId: s.string().check(s.minLength(1), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      status: s.string().check(s.minLength(1), s.maxLength(1024)),
    },
    { additionalProperties: s.json() },
  ),
);
