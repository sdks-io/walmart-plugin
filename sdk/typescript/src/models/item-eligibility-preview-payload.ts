import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { programSchema, type Program } from "./program.js";

/** Eligibility result for the requested item and program. */
export type ItemEligibilityPreviewPayload = {
  /** Walmart item identifier evaluated for eligibility. */
  itemId?: string;
  /** Program for which the item's eligibility is being evaluated. */
  program?: Program;
  /** Indicates whether the item is eligible for the specified program. */
  isEligibleForProgram?: boolean;
  /** List of reasons why the item is not eligible for the specified program. */
  ineligibilityReasonList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const itemEligibilityPreviewPayloadSchema: Schema<ItemEligibilityPreviewPayload> =
  s.object<ItemEligibilityPreviewPayload>(
    {
      itemId: s.optional(s.string()),
      program: s.optional(s.lazy(() => programSchema)),
      isEligibleForProgram: s.optional(s.boolean()),
      ineligibilityReasonList: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
