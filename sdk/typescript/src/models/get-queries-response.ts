import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paginationDataKioskSchema, type PaginationDataKiosk } from "./pagination-data-kiosk.js";
import { querySchema, type Query } from "./query.js";

export type GetQueriesResponse = {
  queries?: Query[];
  pagination?: PaginationDataKiosk;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getQueriesResponseSchema: Schema<GetQueriesResponse> = s.object<GetQueriesResponse>(
  {
    queries: s.optional(s.array(s.lazy(() => querySchema))),
    pagination: s.optional(s.lazy(() => paginationDataKioskSchema)),
  },
  { additionalProperties: s.json() },
);
