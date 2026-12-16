import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Program for which the item's eligibility is being evaluated. */
export const Program = {
  Inbound: "INBOUND",
  Commingling: "COMMINGLING",
} as const;
export type Program = (typeof Program)[keyof typeof Program] | (string & {});

export const programSchema: EnumSchema<Program> = s.enumOf<Program>(Program);
