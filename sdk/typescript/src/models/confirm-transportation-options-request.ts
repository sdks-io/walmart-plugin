import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonTransportationSelectionInternalSchema,
  commonTransportationSelectionSchema,
  type CommonTransportationSelection,
} from "./common-transportation-selection.js";

/** The `confirmTransportationOptions` request. */
export type ConfirmTransportationOptionsRequest = {
  /** Information needed to confirm one of the available transportation options. */
  transportationSelections: CommonTransportationSelection[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const confirmTransportationOptionsRequestProperties: s.Shape<ConfirmTransportationOptionsRequest> = {
  transportationSelections: s.array(s.lazy(() => commonTransportationSelectionInternalSchema)),
};

export const confirmTransportationOptionsRequestInternalSchema: Schema<ConfirmTransportationOptionsRequest> =
  s.object<ConfirmTransportationOptionsRequest>(confirmTransportationOptionsRequestProperties, {
    additionalProperties: s.json(),
  });

export const confirmTransportationOptionsRequestSchema: Schema<ConfirmTransportationOptionsRequest> =
  s.lazySchema(() =>
    s.object<ConfirmTransportationOptionsRequest>(
      {
        ...confirmTransportationOptionsRequestProperties,
        transportationSelections: s
          .array(s.lazy(() => commonTransportationSelectionSchema))
          .check(s.minLength(1)),
      },
      { additionalProperties: s.json() },
    ),
  );
