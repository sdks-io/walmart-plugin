import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonContactInformationInternalSchema,
  commonContactInformationSchema,
  type CommonContactInformation,
} from "./common-contact-information.js";

/** The transportation option selected to confirm. */
export type CommonTransportationSelection = {
  /** The seller's contact information. */
  contactInformation?: CommonContactInformation;
  /** Shipment ID that the transportation option is for. */
  shipmentId: string;
  /** Transportation option being selected for the provided shipment. */
  transportationOptionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonTransportationSelectionProperties: s.Shape<CommonTransportationSelection> = {
  contactInformation: s.optional(s.lazy(() => commonContactInformationInternalSchema)),
  shipmentId: s.string(),
  transportationOptionId: s.string(),
};

export const commonTransportationSelectionInternalSchema: Schema<CommonTransportationSelection> =
  s.object<CommonTransportationSelection>(commonTransportationSelectionProperties, {
    additionalProperties: s.json(),
  });

export const commonTransportationSelectionSchema: Schema<CommonTransportationSelection> = s.lazySchema(() =>
  s.object<CommonTransportationSelection>(
    {
      ...commonTransportationSelectionProperties,
      contactInformation: s.optional(s.lazy(() => commonContactInformationSchema)),
      shipmentId: s.string().check(s.minLength(1), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      transportationOptionId: s.string().check(s.minLength(1), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
    },
    { additionalProperties: s.json() },
  ),
);
