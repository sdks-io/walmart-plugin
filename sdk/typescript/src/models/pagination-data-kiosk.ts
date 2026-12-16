import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PaginationDataKiosk = {
  paginationToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginationDataKioskSchema: Schema<PaginationDataKiosk> = s.object<PaginationDataKiosk>(
  {
    paginationToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
