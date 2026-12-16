import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Attributes used to distinguish product variations, such as color and size. */
export type VariationTheme = {
  /** Attributes used to distinguish variations, such as color and size. */
  attributes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const variationThemeSchema: Schema<VariationTheme> = s.object<VariationTheme>(
  {
    attributes: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
