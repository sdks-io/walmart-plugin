import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateQueryResponse = {
  queryId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createQueryResponseSchema: Schema<CreateQueryResponse> = s.object<CreateQueryResponse>(
  {
    queryId: s.string(),
  },
  { additionalProperties: s.json() },
);
