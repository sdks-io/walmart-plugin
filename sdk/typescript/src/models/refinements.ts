import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  classificationRefinementSchema,
  type ClassificationRefinement,
} from "./classification-refinement.js";
import { departmentSchema, type Department } from "./department.js";

/** Department and classification information associated with search results. */
export type Refinements = {
  departments?: Department[];
  classificationRefinements?: ClassificationRefinement[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const refinementsSchema: Schema<Refinements> = s.object<Refinements>(
  {
    departments: s.optional(s.array(s.lazy(() => departmentSchema))),
    classificationRefinements: s.optional(s.array(s.lazy(() => classificationRefinementSchema))),
  },
  { additionalProperties: s.json() },
);
