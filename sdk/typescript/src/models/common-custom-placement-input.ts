import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonItemInputInternalSchema,
  commonItemInputSchema,
  type CommonItemInput,
} from "./common-item-input.js";

/** Provide units going to the ship node. */
export type CommonCustomPlacementInput = {
  /** Items included while creating Inbound Plan. */
  items: CommonItemInput[];
  /** Ship Node ID. */
  warehouseId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonCustomPlacementInputProperties: s.Shape<CommonCustomPlacementInput> = {
  items: s.array(s.lazy(() => commonItemInputInternalSchema)),
  warehouseId: s.string(),
};

export const commonCustomPlacementInputInternalSchema: Schema<CommonCustomPlacementInput> =
  s.object<CommonCustomPlacementInput>(commonCustomPlacementInputProperties, {
    additionalProperties: s.json(),
  });

export const commonCustomPlacementInputSchema: Schema<CommonCustomPlacementInput> = s.lazySchema(() =>
  s.object<CommonCustomPlacementInput>(
    {
      ...commonCustomPlacementInputProperties,
      items: s.array(s.lazy(() => commonItemInputSchema)).check(s.minLength(1), s.maxLength(2000)),
      warehouseId: s.string().check(s.minLength(1), s.maxLength(1024)),
    },
    { additionalProperties: s.json() },
  ),
);
