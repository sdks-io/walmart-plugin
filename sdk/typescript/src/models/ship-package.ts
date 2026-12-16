import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  packageDimensionsOrdersInternalSchema,
  packageDimensionsOrdersSchema,
  type PackageDimensionsOrders,
} from "./package-dimensions-orders.js";
import { shipPackageLineSchema, type ShipPackageLine } from "./ship-package-line.js";
import { trackingInfoSchema, type TrackingInfo } from "./tracking-info.js";

/** Tracking, dimensions, and order lines associated with a package. */
export type ShipPackage = {
  /** Optional identifier supplied for the physical package. */
  packageId?: string;
  /** Carrier, tracking number, and shipment details. */
  trackingInfo: TrackingInfo;
  /** Physical dimensions and weight of a package. */
  dimensions?: PackageDimensionsOrders;
  /** Order lines included in this package. Provide at least one line. */
  lines: ShipPackageLine[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const shipPackageProperties: s.Shape<ShipPackage> = {
  packageId: s.optional(s.string()),
  trackingInfo: trackingInfoSchema,
  dimensions: s.optional(s.lazy(() => packageDimensionsOrdersInternalSchema)),
  lines: s.array(s.lazy(() => shipPackageLineSchema)),
};

export const shipPackageInternalSchema: Schema<ShipPackage> = s.object<ShipPackage>(shipPackageProperties, {
  additionalProperties: s.json(),
});

export const shipPackageSchema: Schema<ShipPackage> = s.lazySchema(() =>
  s.object<ShipPackage>(
    {
      ...shipPackageProperties,
      dimensions: s.optional(s.lazy(() => packageDimensionsOrdersSchema)),
      lines: s.array(s.lazy(() => shipPackageLineSchema)).check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
