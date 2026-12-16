import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonBoxContentInformationSourceSchema,
  type CommonBoxContentInformationSource,
} from "./common-box-content-information-source.js";
import {
  commonDimensionsInternalSchema,
  commonDimensionsSchema,
  type CommonDimensions,
} from "./common-dimensions.js";
import {
  commonItemInputInternalSchema,
  commonItemInputSchema,
  type CommonItemInput,
} from "./common-item-input.js";
import { commonWeightInternalSchema, commonWeightSchema, type CommonWeight } from "./common-weight.js";

/** Input information for updating a box. */
export type CommonBoxUpdateInput = {
  /** Indication of how box content is meant to be provided. */
  contentInformationSource: CommonBoxContentInformationSource;
  /** Measurement of a package's dimensions. */
  dimensions: CommonDimensions;
  /**
   * The items and their quantity in the box. This must be empty if the box
   * `contentInformationSource` is `BARCODE_2D` or `MANUAL_PROCESS`.
   */
  items?: CommonItemInput[];
  /**
   * Primary key to uniquely identify a Box Package. Provide to update an existing box; omit to add
   * a new box. Any existing packageIds not provided will be treated as to-be-removed.
   */
  packageId?: string;
  /**
   * The number of containers where all other properties like weight or dimensions are identical.
   */
  quantity: number;
  /** The weight of a package. */
  weight: CommonWeight;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonBoxUpdateInputProperties: s.Shape<CommonBoxUpdateInput> = {
  contentInformationSource: commonBoxContentInformationSourceSchema,
  dimensions: commonDimensionsInternalSchema,
  items: s.optional(s.array(s.lazy(() => commonItemInputInternalSchema))),
  packageId: s.optional(s.string()),
  quantity: s.int(),
  weight: commonWeightInternalSchema,
};

export const commonBoxUpdateInputInternalSchema: Schema<CommonBoxUpdateInput> =
  s.object<CommonBoxUpdateInput>(commonBoxUpdateInputProperties, { additionalProperties: s.json() });

export const commonBoxUpdateInputSchema: Schema<CommonBoxUpdateInput> = s.lazySchema(() =>
  s.object<CommonBoxUpdateInput>(
    {
      ...commonBoxUpdateInputProperties,
      dimensions: commonDimensionsSchema,
      items: s.optional(s.array(s.lazy(() => commonItemInputSchema))),
      packageId: s.optional(s.string().check(s.minLength(38), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$"))),
      quantity: s.int().check(s.gte(1), s.lte(10000)),
      weight: commonWeightSchema,
    },
    { additionalProperties: s.json() },
  ),
);
