import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonInternalSchema, reasonSchema, type Reason } from "./reason.js";

export type Restriction = {
  marketplaceId: string;
  conditionType: string;
  /** Empty array means listing is not restricted */
  reasons?: Reason[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const restrictionProperties: s.Shape<Restriction> = {
  marketplaceId: s.string(),
  conditionType: s.string(),
  reasons: s.optional(s.array(s.lazy(() => reasonInternalSchema))),
};

export const restrictionInternalSchema: Schema<Restriction> = s.object<Restriction>(restrictionProperties, {
  additionalProperties: s.json(),
});

export const restrictionSchema: Schema<Restriction> = s.lazySchema(() =>
  s.object<Restriction>(
    {
      ...restrictionProperties,
      reasons: s.optional(s.array(s.lazy(() => reasonSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
