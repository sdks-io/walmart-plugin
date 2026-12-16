import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subRegionSchema, type SubRegion } from "./sub-region.js";

export type Region = {
  regionCode?: string;
  regionName?: string;
  subRegions?: SubRegion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const regionSchema: Schema<Region> = s.object<Region>(
  {
    regionCode: s.optional(s.string()),
    regionName: s.optional(s.string()),
    subRegions: s.optional(s.array(s.lazy(() => subRegionSchema))),
  },
  { additionalProperties: s.json() },
);
