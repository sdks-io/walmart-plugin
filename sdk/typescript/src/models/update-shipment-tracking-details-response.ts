import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The `updateShipmentTrackingDetails` response. */
export type UpdateShipmentTrackingDetailsResponse = {
  /** UUID for the given operation. */
  operationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateShipmentTrackingDetailsResponseProperties: s.Shape<UpdateShipmentTrackingDetailsResponse> = {
  operationId: s.string(),
};

export const updateShipmentTrackingDetailsResponseInternalSchema: Schema<UpdateShipmentTrackingDetailsResponse> =
  s.object<UpdateShipmentTrackingDetailsResponse>(updateShipmentTrackingDetailsResponseProperties, {
    additionalProperties: s.json(),
  });

export const updateShipmentTrackingDetailsResponseSchema: Schema<UpdateShipmentTrackingDetailsResponse> =
  s.lazySchema(() =>
    s.object<UpdateShipmentTrackingDetailsResponse>(
      {
        ...updateShipmentTrackingDetailsResponseProperties,
        operationId: s.string().check(s.minLength(36), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      },
      { additionalProperties: s.json() },
    ),
  );
