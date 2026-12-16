import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  researchingQuantityEntryInternalSchema,
  researchingQuantityEntrySchema,
  type ResearchingQuantityEntry,
} from "./researching-quantity-entry.js";

/** Units under investigation for inventory discrepancies. */
export type ResearchingQuantity = {
  /** Total units currently under investigation. */
  totalResearchingQuantity?: number | null;
  /** Breakdown of researching units by investigation duration. */
  researchingQuantityBreakdown?: ResearchingQuantityEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const researchingQuantityProperties: s.Shape<ResearchingQuantity> = {
  totalResearchingQuantity: s.optionalNullable(s.int()),
  researchingQuantityBreakdown: s.optional(s.array(s.lazy(() => researchingQuantityEntryInternalSchema))),
};

export const researchingQuantityInternalSchema: Schema<ResearchingQuantity> = s.object<ResearchingQuantity>(
  researchingQuantityProperties,
  { additionalProperties: s.json() },
);

export const researchingQuantitySchema: Schema<ResearchingQuantity> = s.lazySchema(() =>
  s.object<ResearchingQuantity>(
    {
      ...researchingQuantityProperties,
      totalResearchingQuantity: s.optionalNullable(s.int().check(s.gte(0))),
      researchingQuantityBreakdown: s.optional(s.array(s.lazy(() => researchingQuantityEntrySchema))),
    },
    { additionalProperties: s.json() },
  ),
);
