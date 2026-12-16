import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Value and language information for a product attribute. */
export type ItemAttribute = {
  /** Human-readable value of the product attribute. */
  displayValue?: string;
  /** Machine-readable value of the product attribute. */
  value?: Record<string, unknown>;
  /** Language code for the attribute value, such as `en-US` or `fr-CA`. @default "en_US" */
  language?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const itemAttributeSchema: Schema<ItemAttribute> = s.object<ItemAttribute>(
  {
    displayValue: s.optional(s.string()),
    value: s.optional(s.record(s.string(), s.unknown())),
    language: s.defaulted(s.string(), "en_US"),
  },
  { additionalProperties: s.json() },
);
