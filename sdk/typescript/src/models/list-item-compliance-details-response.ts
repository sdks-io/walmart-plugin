import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonComplianceDetailInternalSchema,
  commonComplianceDetailSchema,
  type CommonComplianceDetail,
} from "./common-compliance-detail.js";

/** The `listItemComplianceDetails` response. */
export type ListItemComplianceDetailsResponse = {
  /** List of compliance details. */
  complianceDetails?: CommonComplianceDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listItemComplianceDetailsResponseProperties: s.Shape<ListItemComplianceDetailsResponse> = {
  complianceDetails: s.optional(s.array(s.lazy(() => commonComplianceDetailInternalSchema))),
};

export const listItemComplianceDetailsResponseInternalSchema: Schema<ListItemComplianceDetailsResponse> =
  s.object<ListItemComplianceDetailsResponse>(listItemComplianceDetailsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listItemComplianceDetailsResponseSchema: Schema<ListItemComplianceDetailsResponse> =
  s.lazySchema(() =>
    s.object<ListItemComplianceDetailsResponse>(
      {
        ...listItemComplianceDetailsResponseProperties,
        complianceDetails: s.optional(s.array(s.lazy(() => commonComplianceDetailSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
