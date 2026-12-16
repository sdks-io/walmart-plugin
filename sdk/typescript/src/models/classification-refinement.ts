import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Category information and matching result count. */
export type ClassificationRefinement = {
  /** Identifier of the classification category. */
  categoryId?: string;
  /** Display name of the classification category. */
  displayName?: string;
  /** Number of search results associated with the classification category. */
  numberOfResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const classificationRefinementSchema: Schema<ClassificationRefinement> =
  s.object<ClassificationRefinement>(
    {
      categoryId: s.optional(s.string()),
      displayName: s.optional(s.string()),
      numberOfResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
