import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Department identifier and display name. */
export type Department = {
  /** Identifier of the department. */
  departmentId?: string;
  /** Display name of the department. */
  displayName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const departmentSchema: Schema<Department> = s.object<Department>(
  {
    departmentId: s.optional(s.string()),
    displayName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
