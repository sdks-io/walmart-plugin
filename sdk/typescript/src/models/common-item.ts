import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonPrepInstructionInternalSchema,
  commonPrepInstructionSchema,
  type CommonPrepInstruction,
} from "./common-prep-instruction.js";

/** Information associated with a single SKU in the seller's catalog. */
export type CommonItem = {
  /**
   * The merchant-defined SKU ID (upstream Inbound Order Workflow `sku`; also referred to as
   * `sellerSku` in Amazon SP-API-parity contexts).
   */
  msku: string;
  /**
   * Walmart item number (upstream `itemId`, sourced from `poLines.itemNbr`), exposed under the
   * Amazon SP-API-parity `asin` name for this shared item shape. Optional; not populated on every
   * list surface.
   */
  asin?: string;
  /**
   * Global Trade Item Number for this item (upstream `gtin`). Optional; not populated on every list
   * surface.
   */
  fnsku?: string;
  /**
   * The expiration date of the MSKU. In ISO 8601 date format with pattern `YYYY-MM-DD`. The same
   * MSKU with different expiration dates cannot go into the same box.
   */
  expiration?: string;
  /**
   * Specifies who will label the items (upstream Inbound Order Workflow `labelOwner`, e.g.
   * `SELLER`, `WALMART`, or `NONE`).
   */
  labelOwner: string;
  /** The manufacturing lot code. */
  manufacturingLotCode?: string;
  /** Special preparations that are required for an item. */
  prepInstructions: CommonPrepInstruction[];
  /** The number of the specified MSKU. */
  quantity: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonItemProperties: s.Shape<CommonItem> = {
  msku: s.string(),
  asin: s.optional(s.string()),
  fnsku: s.optional(s.string()),
  expiration: s.optional(s.string()),
  labelOwner: s.string(),
  manufacturingLotCode: s.optional(s.string()),
  prepInstructions: s.array(s.lazy(() => commonPrepInstructionInternalSchema)),
  quantity: s.int(),
};

export const commonItemInternalSchema: Schema<CommonItem> = s.object<CommonItem>(commonItemProperties, {
  additionalProperties: s.json(),
});

export const commonItemSchema: Schema<CommonItem> = s.lazySchema(() =>
  s.object<CommonItem>(
    {
      ...commonItemProperties,
      msku: s.string().check(s.minLength(1), s.maxLength(255)),
      expiration: s.optional(
        s.string().check(s.pattern("^([0-9]{4})-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$")),
      ),
      labelOwner: s.string().check(s.minLength(1), s.maxLength(1024)),
      manufacturingLotCode: s.optional(s.string().check(s.minLength(1), s.maxLength(256))),
      prepInstructions: s.array(s.lazy(() => commonPrepInstructionSchema)),
      quantity: s.int().check(s.gte(1), s.lte(500000)),
    },
    { additionalProperties: s.json() },
  ),
);
