import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Contains tokens to fetch from a certain page. */
export type CommonPagination = {
  /** When present, pass this string token in the next request to return the next response page. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonPaginationProperties: s.Shape<CommonPagination> = {
  nextToken: s.optional(s.string()),
};

export const commonPaginationInternalSchema: Schema<CommonPagination> = s.object<CommonPagination>(
  commonPaginationProperties,
  { additionalProperties: s.json() },
);

export const commonPaginationSchema: Schema<CommonPagination> = s.lazySchema(() =>
  s.object<CommonPagination>(
    {
      ...commonPaginationProperties,
      nextToken: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
    },
    { additionalProperties: s.json() },
  ),
);
