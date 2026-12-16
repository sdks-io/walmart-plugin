import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonCurrencyInternalSchema,
  commonCurrencySchema,
  type CommonCurrency,
} from "./common-currency.js";

/** Information pertaining to the preparation of inbound goods. */
export type CommonPrepInstruction = {
  /** The type and amount of currency. */
  fee?: CommonCurrency;
  /**
   * Owner of the preparation (upstream Inbound Order Workflow `prepOwner`). Options include
   * `SELLER`, `WALMART`, or `NONE`.
   */
  prepOwner?: string;
  /**
   * Type of preparation that should be done (upstream Inbound Order Workflow `prepType`). WFS
   * currently supports Labeling and Polybagging in practice; `listInboundPlanItems` formally
   * enumerates this same concept as `BAG`, `TAPE`, `WRAP`, `LABEL`.
   */
  prepType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonPrepInstructionProperties: s.Shape<CommonPrepInstruction> = {
  fee: s.optional(s.lazy(() => commonCurrencyInternalSchema)),
  prepOwner: s.optional(s.string()),
  prepType: s.optional(s.string()),
};

export const commonPrepInstructionInternalSchema: Schema<CommonPrepInstruction> =
  s.object<CommonPrepInstruction>(commonPrepInstructionProperties, { additionalProperties: s.json() });

export const commonPrepInstructionSchema: Schema<CommonPrepInstruction> = s.lazySchema(() =>
  s.object<CommonPrepInstruction>(
    {
      ...commonPrepInstructionProperties,
      fee: s.optional(s.lazy(() => commonCurrencySchema)),
      prepOwner: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
      prepType: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
    },
    { additionalProperties: s.json() },
  ),
);
