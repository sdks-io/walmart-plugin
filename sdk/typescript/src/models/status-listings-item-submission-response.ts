import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of the submitted request. */
export const StatusListingsItemSubmissionResponse = {
  Accepted: "ACCEPTED",
  Invalid: "INVALID",
} as const;
export type StatusListingsItemSubmissionResponse =
  | (typeof StatusListingsItemSubmissionResponse)[keyof typeof StatusListingsItemSubmissionResponse]
  | (string & {});

export const statusListingsItemSubmissionResponseSchema: EnumSchema<StatusListingsItemSubmissionResponse> =
  s.enumOf<StatusListingsItemSubmissionResponse>(StatusListingsItemSubmissionResponse);
