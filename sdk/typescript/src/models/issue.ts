import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severitySchema, type Severity } from "./severity.js";

/** Issue associated with a listing or listing submission. */
export type Issue = {
  /** Code that identifies the issue. */
  code: string;
  /** Description of the issue. */
  message: string;
  /** Severity level of the issue. */
  severity: Severity;
  /** Names of the attributes associated with the issue. */
  attributeNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const issueSchema: Schema<Issue> = s.object<Issue>(
  {
    code: s.string(),
    message: s.string(),
    severity: severitySchema,
    attributeNames: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
