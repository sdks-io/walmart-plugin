import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identifierTypeSchema, type IdentifierType } from "./identifier-type.js";

export type ItemIdentifier = {
  /** Type of identifier, such as Walmart Item ID. */
  identifierType?: IdentifierType;
  /** Machine-readable identifier value, such as a 14-digit Walmart Item ID or a 12-digit UPC. */
  identifier?: string;
  /** Walmart Marketplace identifier associated with the item. */
  marketplaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const itemIdentifierSchema: Schema<ItemIdentifier> = s.object<ItemIdentifier>(
  {
    identifierType: s.optional(s.lazy(() => identifierTypeSchema)),
    identifier: s.optional(s.string()),
    marketplaceId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
