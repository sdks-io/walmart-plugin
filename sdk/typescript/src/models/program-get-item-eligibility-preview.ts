import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ProgramGetItemEligibilityPreview = {
  Inbound: "INBOUND",
  Commingling: "COMMINGLING",
} as const;
export type ProgramGetItemEligibilityPreview =
  | (typeof ProgramGetItemEligibilityPreview)[keyof typeof ProgramGetItemEligibilityPreview]
  | (string & {});

export const programGetItemEligibilityPreviewSchema: EnumSchema<ProgramGetItemEligibilityPreview> =
  s.enumOf<ProgramGetItemEligibilityPreview>(ProgramGetItemEligibilityPreview);
