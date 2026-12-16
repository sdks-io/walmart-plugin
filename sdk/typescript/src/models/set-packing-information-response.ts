import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The `setPackingInformation` response. */
export type SetPackingInformationResponse = {
  /** UUID for the given operation. */
  operationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const setPackingInformationResponseProperties: s.Shape<SetPackingInformationResponse> = {
  operationId: s.string(),
};

export const setPackingInformationResponseInternalSchema: Schema<SetPackingInformationResponse> =
  s.object<SetPackingInformationResponse>(setPackingInformationResponseProperties, {
    additionalProperties: s.json(),
  });

export const setPackingInformationResponseSchema: Schema<SetPackingInformationResponse> = s.lazySchema(() =>
  s.object<SetPackingInformationResponse>(
    {
      ...setPackingInformationResponseProperties,
      operationId: s.string().check(s.minLength(36), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
    },
    { additionalProperties: s.json() },
  ),
);
