import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Image associated with the listing. */
export type ItemImageListingsItems = {
  /** URL of the image. */
  link?: string;
  /** Height of the image. */
  height?: number;
  /** Width of the image. */
  width?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const itemImageListingsItemsProperties: s.Shape<ItemImageListingsItems> = {
  link: s.optional(s.string()),
  height: s.optional(s.int()),
  width: s.optional(s.int()),
};

export const itemImageListingsItemsInternalSchema: Schema<ItemImageListingsItems> =
  s.object<ItemImageListingsItems>(itemImageListingsItemsProperties, { additionalProperties: s.json() });

export const itemImageListingsItemsSchema: Schema<ItemImageListingsItems> = s.lazySchema(() =>
  s.object<ItemImageListingsItems>(
    {
      ...itemImageListingsItemsProperties,
      link: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
