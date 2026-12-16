import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonCustomPlacementInputInternalSchema,
  commonCustomPlacementInputSchema,
  type CommonCustomPlacementInput,
} from "./common-custom-placement-input.js";

/** The `generatePlacementOptions` request. */
export type GeneratePlacementOptionsRequest = {
  /** Custom placement options to add to the plan. */
  customPlacement?: CommonCustomPlacementInput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const generatePlacementOptionsRequestProperties: s.Shape<GeneratePlacementOptionsRequest> = {
  customPlacement: s.optional(s.array(s.lazy(() => commonCustomPlacementInputInternalSchema))),
};

export const generatePlacementOptionsRequestInternalSchema: Schema<GeneratePlacementOptionsRequest> =
  s.object<GeneratePlacementOptionsRequest>(generatePlacementOptionsRequestProperties, {
    additionalProperties: s.json(),
  });

export const generatePlacementOptionsRequestSchema: Schema<GeneratePlacementOptionsRequest> = s.lazySchema(
  () =>
    s.object<GeneratePlacementOptionsRequest>(
      {
        ...generatePlacementOptionsRequestProperties,
        customPlacement: s.optional(s.array(s.lazy(() => commonCustomPlacementInputSchema))),
      },
      { additionalProperties: s.json() },
    ),
);
