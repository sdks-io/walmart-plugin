import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of the listing. */
export const Status = {
  Buyable: "BUYABLE",
  Suppressed: "SUPPRESSED",
  Discoverable: "DISCOVERABLE",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
