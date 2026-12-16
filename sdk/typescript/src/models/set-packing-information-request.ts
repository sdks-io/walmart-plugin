import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonPackageGroupingInputInternalSchema,
  commonPackageGroupingInputSchema,
  type CommonPackageGroupingInput,
} from "./common-package-grouping-input.js";

/** The `setPackingInformation` request. */
export type SetPackingInformationRequest = {
  /** List of packing information for the inbound plan. */
  packageGroupings: CommonPackageGroupingInput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const setPackingInformationRequestProperties: s.Shape<SetPackingInformationRequest> = {
  packageGroupings: s.array(s.lazy(() => commonPackageGroupingInputInternalSchema)),
};

export const setPackingInformationRequestInternalSchema: Schema<SetPackingInformationRequest> =
  s.object<SetPackingInformationRequest>(setPackingInformationRequestProperties, {
    additionalProperties: s.json(),
  });

export const setPackingInformationRequestSchema: Schema<SetPackingInformationRequest> = s.lazySchema(() =>
  s.object<SetPackingInformationRequest>(
    {
      ...setPackingInformationRequestProperties,
      packageGroupings: s.array(s.lazy(() => commonPackageGroupingInputSchema)).check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
