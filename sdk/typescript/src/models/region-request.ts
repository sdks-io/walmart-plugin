import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subRegionRequestSchema, type SubRegionRequest } from "./sub-region-request.js";

export type RegionRequest = {
  /**
   * Region code. Observed values include `C` (48 State), `H` (AK and HI) and state-level codes such
   * as `PA1` or `TX10`.
   */
  regionCode: string;
  regionName?: string;
  subRegions?: SubRegionRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const regionRequestSchema: Schema<RegionRequest> = s.object<RegionRequest>(
  {
    regionCode: s.string(),
    regionName: s.optional(s.string()),
    subRegions: s.optional(s.array(s.lazy(() => subRegionRequestSchema))),
  },
  { additionalProperties: s.json() },
);
