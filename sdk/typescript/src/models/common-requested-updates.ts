import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonBoxUpdateInputInternalSchema,
  commonBoxUpdateInputSchema,
  type CommonBoxUpdateInput,
} from "./common-box-update-input.js";
import {
  commonItemInputInternalSchema,
  commonItemInputSchema,
  type CommonItemInput,
} from "./common-item-input.js";

/** Objects that were included in the update request. */
export type CommonRequestedUpdates = {
  /** A list of boxes that will be present in the shipment after the update. */
  boxes?: CommonBoxUpdateInput[];
  /** A list of all items that will be present in the shipment after the update. */
  items?: CommonItemInput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonRequestedUpdatesProperties: s.Shape<CommonRequestedUpdates> = {
  boxes: s.optional(s.array(s.lazy(() => commonBoxUpdateInputInternalSchema))),
  items: s.optional(s.array(s.lazy(() => commonItemInputInternalSchema))),
};

export const commonRequestedUpdatesInternalSchema: Schema<CommonRequestedUpdates> =
  s.object<CommonRequestedUpdates>(commonRequestedUpdatesProperties, { additionalProperties: s.json() });

export const commonRequestedUpdatesSchema: Schema<CommonRequestedUpdates> = s.lazySchema(() =>
  s.object<CommonRequestedUpdates>(
    {
      ...commonRequestedUpdatesProperties,
      boxes: s.optional(s.array(s.lazy(() => commonBoxUpdateInputSchema))),
      items: s.optional(s.array(s.lazy(() => commonItemInputSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
