import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The `updateItemComplianceDetails` response. */
export type UpdateItemComplianceDetailsResponse = {
  /** UUID for the given operation. */
  operationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateItemComplianceDetailsResponseProperties: s.Shape<UpdateItemComplianceDetailsResponse> = {
  operationId: s.string(),
};

export const updateItemComplianceDetailsResponseInternalSchema: Schema<UpdateItemComplianceDetailsResponse> =
  s.object<UpdateItemComplianceDetailsResponse>(updateItemComplianceDetailsResponseProperties, {
    additionalProperties: s.json(),
  });

export const updateItemComplianceDetailsResponseSchema: Schema<UpdateItemComplianceDetailsResponse> =
  s.lazySchema(() =>
    s.object<UpdateItemComplianceDetailsResponse>(
      {
        ...updateItemComplianceDetailsResponseProperties,
        operationId: s.string().check(s.minLength(36), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      },
      { additionalProperties: s.json() },
    ),
  );
