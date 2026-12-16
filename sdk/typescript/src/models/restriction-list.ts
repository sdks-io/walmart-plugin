import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { restrictionInternalSchema, restrictionSchema, type Restriction } from "./restriction.js";

export type RestrictionList = {
  restrictions?: Restriction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const restrictionListProperties: s.Shape<RestrictionList> = {
  restrictions: s.optional(s.array(s.lazy(() => restrictionInternalSchema))),
};

export const restrictionListInternalSchema: Schema<RestrictionList> = s.object<RestrictionList>(
  restrictionListProperties,
  { additionalProperties: s.json() },
);

export const restrictionListSchema: Schema<RestrictionList> = s.lazySchema(() =>
  s.object<RestrictionList>(
    {
      ...restrictionListProperties,
      restrictions: s.optional(s.array(s.lazy(() => restrictionSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
