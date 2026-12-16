import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PaginationCreateQuerySpecification = {
  /** Maximum number of results per document */
  size?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginationCreateQuerySpecificationSchema: Schema<PaginationCreateQuerySpecification> =
  s.object<PaginationCreateQuerySpecification>(
    {
      size: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
