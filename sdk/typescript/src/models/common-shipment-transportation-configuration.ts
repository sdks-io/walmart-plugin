import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonContactInformationInternalSchema,
  commonContactInformationSchema,
  type CommonContactInformation,
} from "./common-contact-information.js";
import {
  commonFreightInformationInternalSchema,
  commonFreightInformationSchema,
  type CommonFreightInformation,
} from "./common-freight-information.js";
import {
  commonPalletInputInternalSchema,
  commonPalletInputSchema,
  type CommonPalletInput,
} from "./common-pallet-input.js";
import { commonWindowInputSchema, type CommonWindowInput } from "./common-window-input.js";

/** Details needed to generate the transportation options. */
export type CommonShipmentTransportationConfiguration = {
  /** The seller's contact information. */
  contactInformation?: CommonContactInformation;
  /** Freight information describes the SKUs that are in transit. */
  freightInformation?: CommonFreightInformation;
  /** List of pallet configuration inputs. */
  pallets?: CommonPalletInput[];
  /** Contains only a starting DateTime. */
  readyToShipWindow: CommonWindowInput;
  /** Identifier of a shipment. */
  shipmentId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonShipmentTransportationConfigurationProperties: s.Shape<CommonShipmentTransportationConfiguration> =
  {
    contactInformation: s.optional(s.lazy(() => commonContactInformationInternalSchema)),
    freightInformation: s.optional(s.lazy(() => commonFreightInformationInternalSchema)),
    pallets: s.optional(s.array(s.lazy(() => commonPalletInputInternalSchema))),
    readyToShipWindow: commonWindowInputSchema,
    shipmentId: s.string(),
  };

export const commonShipmentTransportationConfigurationInternalSchema: Schema<CommonShipmentTransportationConfiguration> =
  s.object<CommonShipmentTransportationConfiguration>(commonShipmentTransportationConfigurationProperties, {
    additionalProperties: s.json(),
  });

export const commonShipmentTransportationConfigurationSchema: Schema<CommonShipmentTransportationConfiguration> =
  s.lazySchema(() =>
    s.object<CommonShipmentTransportationConfiguration>(
      {
        ...commonShipmentTransportationConfigurationProperties,
        contactInformation: s.optional(s.lazy(() => commonContactInformationSchema)),
        freightInformation: s.optional(s.lazy(() => commonFreightInformationSchema)),
        pallets: s.optional(s.array(s.lazy(() => commonPalletInputSchema))),
        shipmentId: s.string().check(s.minLength(1), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      },
      { additionalProperties: s.json() },
    ),
  );
