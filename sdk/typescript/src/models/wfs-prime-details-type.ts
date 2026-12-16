import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Walmart Fulfillment Services (WFS) Prime eligibility information for the offer. */
export type WfsPrimeDetailsType = {
  /** Indicates whether the offer is eligible for WFS Prime. */
  isWfsPrime: boolean;
  /** Indicates whether the offer is eligible for WFS Prime throughout the marketplace. */
  isNationalWfsPrime: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wfsPrimeDetailsTypeSchema: Schema<WfsPrimeDetailsType> = s.object<WfsPrimeDetailsType>(
  {
    isWfsPrime: s.boolean(),
    isNationalWfsPrime: s.boolean(),
    _keysMap: {
      isWfsPrime: "IsWFSPrime",
      isNationalWfsPrime: "IsNationalWFSPrime",
    },
  },
  { additionalProperties: s.json() },
);
