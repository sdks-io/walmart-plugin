import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameSchema, type Name } from "./name.js";

export type ResearchingQuantityEntry = {
  /** Duration category of the investigation. */
  name?: Name;
  /** Number of units in this investigation duration category. */
  quantity?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const researchingQuantityEntryProperties: s.Shape<ResearchingQuantityEntry> = {
  name: s.optional(s.lazy(() => nameSchema)),
  quantity: s.optional(s.int()),
};

export const researchingQuantityEntryInternalSchema: Schema<ResearchingQuantityEntry> =
  s.object<ResearchingQuantityEntry>(researchingQuantityEntryProperties, { additionalProperties: s.json() });

export const researchingQuantityEntrySchema: Schema<ResearchingQuantityEntry> = s.lazySchema(() =>
  s.object<ResearchingQuantityEntry>(
    {
      ...researchingQuantityEntryProperties,
      quantity: s.optional(s.int().check(s.gte(0))),
    },
    { additionalProperties: s.json() },
  ),
);
