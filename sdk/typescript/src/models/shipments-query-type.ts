import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Selects which filter combination `getShipments` applies (upstream `QueryType`). */
export const ShipmentsQueryType = {
  Shipment: "SHIPMENT",
  DateRange: "DATE_RANGE",
  NextToken: "NEXT_TOKEN",
} as const;
export type ShipmentsQueryType = (typeof ShipmentsQueryType)[keyof typeof ShipmentsQueryType] | (string & {});

export const shipmentsQueryTypeSchema: EnumSchema<ShipmentsQueryType> =
  s.enumOf<ShipmentsQueryType>(ShipmentsQueryType);
