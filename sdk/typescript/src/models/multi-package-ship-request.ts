import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shipPackageInternalSchema, shipPackageSchema, type ShipPackage } from "./ship-package.js";

/** Packages and their associated order lines for a shipment. */
export type MultiPackageShipRequest = {
  /** Packages included in the multi-package shipment. Provide at least one package. */
  packages: ShipPackage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const multiPackageShipRequestProperties: s.Shape<MultiPackageShipRequest> = {
  packages: s.array(s.lazy(() => shipPackageInternalSchema)),
};

export const multiPackageShipRequestInternalSchema: Schema<MultiPackageShipRequest> =
  s.object<MultiPackageShipRequest>(multiPackageShipRequestProperties, { additionalProperties: s.json() });

export const multiPackageShipRequestSchema: Schema<MultiPackageShipRequest> = s.lazySchema(() =>
  s.object<MultiPackageShipRequest>(
    {
      ...multiPackageShipRequestProperties,
      packages: s.array(s.lazy(() => shipPackageSchema)).check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
