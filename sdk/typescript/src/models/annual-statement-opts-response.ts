import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnnualStatementOptsResponse = {
  isOptedIn?: boolean;
  statementYear?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const annualStatementOptsResponseSchema: Schema<AnnualStatementOptsResponse> =
  s.object<AnnualStatementOptsResponse>(
    {
      isOptedIn: s.optional(s.boolean()),
      statementYear: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
