import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A problem with additional properties persisted to an operation. */
export type CommonOperationProblem = {
  /** An error code that identifies the type of error that occurred. */
  code: string;
  /** Additional details that can help the caller understand or fix the issue. */
  details?: string;
  /** A message that describes the error condition. */
  message: string;
  /** The severity of the problem. Possible values: `WARNING`, `ERROR`. */
  severity: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonOperationProblemProperties: s.Shape<CommonOperationProblem> = {
  code: s.string(),
  details: s.optional(s.string()),
  message: s.string(),
  severity: s.string(),
};

export const commonOperationProblemInternalSchema: Schema<CommonOperationProblem> =
  s.object<CommonOperationProblem>(commonOperationProblemProperties, { additionalProperties: s.json() });

export const commonOperationProblemSchema: Schema<CommonOperationProblem> = s.lazySchema(() =>
  s.object<CommonOperationProblem>(
    {
      ...commonOperationProblemProperties,
      code: s.string().check(s.minLength(1), s.maxLength(256)),
      details: s.optional(s.string().check(s.minLength(0), s.maxLength(8192))),
      message: s.string().check(s.minLength(1), s.maxLength(2048)),
      severity: s.string().check(s.minLength(1), s.maxLength(1024)),
    },
    { additionalProperties: s.json() },
  ),
);
