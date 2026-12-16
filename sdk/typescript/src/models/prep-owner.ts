import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Party responsible for the prep. Possible values: SELLER, WALMART. */
export const PrepOwner = {
  Seller: "SELLER",
  Walmart: "WALMART",
} as const;
export type PrepOwner = (typeof PrepOwner)[keyof typeof PrepOwner] | (string & {});

export const prepOwnerSchema: EnumSchema<PrepOwner> = s.enumOf<PrepOwner>(PrepOwner);
