import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PaginationQuery = {
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginationQuerySchema: Schema<PaginationQuery> = s.object<PaginationQuery>(
  {
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
