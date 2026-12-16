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
import { commonItemInternalSchema, commonItemSchema, type CommonItem } from "./common-item.js";
import { commonRegionInternalSchema, commonRegionSchema, type CommonRegion } from "./common-region.js";
import { commonWeightInternalSchema, commonWeightSchema, type CommonWeight } from "./common-weight.js";

/** Contains information about a box used in the inbound plan. */
export type CommonBox = {
  /** The ID provided by Walmart that identifies a given box. */
  boxId?: string;
  /** Indication of how box content is meant to be provided. */
  contentInformationSource?: CommonBoxContentInformationSource;
  /** Representation of a location used within the inbounding experience. */
  destinationRegion?: CommonRegion;
  /** Measurement of a package's dimensions. */
  dimensions?: CommonDimensions;
  /** The external identifier for this container / box. */
  externalContainerIdentifier?: string;
  /** Type of the external identifier used. Can be: `WALMART`, `SSCC`. */
  externalContainerIdentifierType?: string;
  /** Items contained within the box. */
  items?: CommonItem[];
  /** Primary key to uniquely identify a Package (Box or Pallet). */
  packageId: string;
  /**
   * The number of containers where all other properties like weight or dimensions are identical.
   */
  quantity?: number;
  /** Template name of the box. */
  templateName?: string;
  /** The weight of a package. */
  weight?: CommonWeight;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonBoxProperties: s.Shape<CommonBox> = {
  boxId: s.optional(s.string()),
  contentInformationSource: s.optional(s.lazy(() => commonBoxContentInformationSourceSchema)),
  destinationRegion: s.optional(s.lazy(() => commonRegionInternalSchema)),
  dimensions: s.optional(s.lazy(() => commonDimensionsInternalSchema)),
  externalContainerIdentifier: s.optional(s.string()),
  externalContainerIdentifierType: s.optional(s.string()),
  items: s.optional(s.array(s.lazy(() => commonItemInternalSchema))),
  packageId: s.string(),
  quantity: s.optional(s.int()),
  templateName: s.optional(s.string()),
  weight: s.optional(s.lazy(() => commonWeightInternalSchema)),
};

export const commonBoxInternalSchema: Schema<CommonBox> = s.object<CommonBox>(commonBoxProperties, {
  additionalProperties: s.json(),
});

export const commonBoxSchema: Schema<CommonBox> = s.lazySchema(() =>
  s.object<CommonBox>(
    {
      ...commonBoxProperties,
      boxId: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
      destinationRegion: s.optional(s.lazy(() => commonRegionSchema)),
      dimensions: s.optional(s.lazy(() => commonDimensionsSchema)),
      externalContainerIdentifier: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
      externalContainerIdentifierType: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
      items: s.optional(s.array(s.lazy(() => commonItemSchema))),
      packageId: s.string().check(s.minLength(38), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      quantity: s.optional(s.int().check(s.gte(1), s.lte(10000))),
      templateName: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
      weight: s.optional(s.lazy(() => commonWeightSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
