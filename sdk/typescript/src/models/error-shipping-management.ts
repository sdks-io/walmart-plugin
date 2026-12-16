import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorShippingManagement = {
  code: string;
  message: string;
  /**
   * Required diagnostic context. The supply source and shipping template operations always return
   * this field as a string, whether the error originated in WSA or AFS. For AFS errors this is
   * `info`, falling back to `description` when `info` is absent.
   */
  details: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorShippingManagementSchema: Schema<ErrorShippingManagement> =
  s.object<ErrorShippingManagement>(
    {
      code: s.string(),
      message: s.string(),
      details: s.string(),
    },
    { additionalProperties: s.json() },
  );
