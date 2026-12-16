import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  getPrepInstructionsPayloadSchema,
  type GetPrepInstructionsPayload,
} from "./get-prep-instructions-payload.js";
import { prepInstructionsErrorSchema, type PrepInstructionsError } from "./prep-instructions-error.js";

/** The `getPrepInstructions` response. */
export type GetPrepInstructionsResponse = {
  /** The payload of the `getPrepInstructions` response. */
  payload?: GetPrepInstructionsPayload;
  /** A list of errors encountered while processing the request. */
  errors?: PrepInstructionsError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPrepInstructionsResponseSchema: Schema<GetPrepInstructionsResponse> =
  s.object<GetPrepInstructionsResponse>(
    {
      payload: s.optional(s.lazy(() => getPrepInstructionsPayloadSchema)),
      errors: s.optional(s.array(s.lazy(() => prepInstructionsErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
