import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  paginationCreateQuerySpecificationSchema,
  type PaginationCreateQuerySpecification,
} from "./pagination-create-query-specification.js";

export type CreateQuerySpecification = {
  /**
   * Structured query string. Format is not yet finalized pending ADR: GraphQL vs Walmart-native
   * query DSL (Pod 4).
   */
  query: string;
  pagination?: PaginationCreateQuerySpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createQuerySpecificationSchema: Schema<CreateQuerySpecification> =
  s.object<CreateQuerySpecification>(
    {
      query: s.string(),
      pagination: s.optional(s.lazy(() => paginationCreateQuerySpecificationSchema)),
    },
    { additionalProperties: s.json() },
  );
