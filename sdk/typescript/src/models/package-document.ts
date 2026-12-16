import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatShippingSchema, type FormatShipping } from "./format-shipping.js";
import { typeShippingSchema, type TypeShipping } from "./type-shipping.js";

export type PackageDocument = {
  type: TypeShipping;
  format: FormatShipping;
  /** Base64-encoded document bytes. */
  contents: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packageDocumentSchema: Schema<PackageDocument> = s.object<PackageDocument>(
  {
    type: typeShippingSchema,
    format: formatShippingSchema,
    contents: s.string(),
  },
  { additionalProperties: s.json() },
);
