import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { variantSchema, type Variant } from "./variant.js";

/** Image information for a catalog item. */
export type ItemImage = {
  /**
   * Image variant type, such as `MAIN` for the primary product image or `SWCH` for a color swatch
   * image.
   */
  variant?: Variant;
  /** URL of the product image. */
  link?: string;
  /** Height of the product image in pixels. */
  height?: number;
  /** Width of the product image in pixels. */
  width?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const itemImageProperties: s.Shape<ItemImage> = {
  variant: s.optional(s.lazy(() => variantSchema)),
  link: s.optional(s.string()),
  height: s.optional(s.int()),
  width: s.optional(s.int()),
};

export const itemImageInternalSchema: Schema<ItemImage> = s.object<ItemImage>(itemImageProperties, {
  additionalProperties: s.json(),
});

export const itemImageSchema: Schema<ItemImage> = s.lazySchema(() =>
  s.object<ItemImage>(
    {
      ...itemImageProperties,
      link: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
