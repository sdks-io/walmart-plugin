import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Representation of a location used within the inbounding experience. */
export type CommonRegion = {
  /** ISO 3166 standard alpha-2 country code. */
  countryCode?: string;
  /** State. */
  state?: string;
  /** An identifier for a Ship Node. */
  warehouseId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonRegionProperties: s.Shape<CommonRegion> = {
  countryCode: s.optional(s.string()),
  state: s.optional(s.string()),
  warehouseId: s.optional(s.string()),
};

export const commonRegionInternalSchema: Schema<CommonRegion> = s.object<CommonRegion>(
  commonRegionProperties,
  { additionalProperties: s.json() },
);

export const commonRegionSchema: Schema<CommonRegion> = s.lazySchema(() =>
  s.object<CommonRegion>(
    {
      ...commonRegionProperties,
      countryCode: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
      state: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
      warehouseId: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
    },
    { additionalProperties: s.json() },
  ),
);
