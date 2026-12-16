import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Pagination tokens, when available for the search operation. */
export type Pagination = {
  nextToken?: string;
  /** Token for requesting the previous page of results, when supported. */
  previousToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginationSchema: Schema<Pagination> = s.object<Pagination>(
  {
    nextToken: s.optional(s.string()),
    previousToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
