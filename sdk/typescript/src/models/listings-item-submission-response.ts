import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { issueSchema, type Issue } from "./issue.js";
import {
  statusListingsItemSubmissionResponseSchema,
  type StatusListingsItemSubmissionResponse,
} from "./status-listings-item-submission-response.js";

/**
 * Response returned after submitting a request to create, update, patch, or delete a listings item.
 */
export type ListingsItemSubmissionResponse = {
  /** Seller SKU associated with the submission. */
  sku: string;
  /** Status of the submitted request. */
  status: StatusListingsItemSubmissionResponse;
  /** Unique identifier for the submission request. */
  submissionId?: string;
  /** Issues associated with the submission. */
  issues?: Issue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listingsItemSubmissionResponseSchema: Schema<ListingsItemSubmissionResponse> =
  s.object<ListingsItemSubmissionResponse>(
    {
      sku: s.string(),
      status: statusListingsItemSubmissionResponseSchema,
      submissionId: s.optional(s.string()),
      issues: s.optional(s.array(s.lazy(() => issueSchema))),
    },
    { additionalProperties: s.json() },
  );
