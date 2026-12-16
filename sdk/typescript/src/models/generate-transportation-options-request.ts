import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonShipmentTransportationConfigurationInternalSchema,
  commonShipmentTransportationConfigurationSchema,
  type CommonShipmentTransportationConfiguration,
} from "./common-shipment-transportation-configuration.js";

/** The `generateTransportationOptions` request. */
export type GenerateTransportationOptionsRequest = {
  /** The placement option to generate transportation options for. */
  placementOptionId: string;
  /** List of shipment transportation configurations. */
  shipmentTransportationConfigurations: CommonShipmentTransportationConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const generateTransportationOptionsRequestProperties: s.Shape<GenerateTransportationOptionsRequest> = {
  placementOptionId: s.string(),
  shipmentTransportationConfigurations: s.array(
    s.lazy(() => commonShipmentTransportationConfigurationInternalSchema),
  ),
};

export const generateTransportationOptionsRequestInternalSchema: Schema<GenerateTransportationOptionsRequest> =
  s.object<GenerateTransportationOptionsRequest>(generateTransportationOptionsRequestProperties, {
    additionalProperties: s.json(),
  });

export const generateTransportationOptionsRequestSchema: Schema<GenerateTransportationOptionsRequest> =
  s.lazySchema(() =>
    s.object<GenerateTransportationOptionsRequest>(
      {
        ...generateTransportationOptionsRequestProperties,
        placementOptionId: s.string().check(s.minLength(1), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
        shipmentTransportationConfigurations: s
          .array(s.lazy(() => commonShipmentTransportationConfigurationSchema))
          .check(s.minLength(1)),
      },
      { additionalProperties: s.json() },
    ),
  );
