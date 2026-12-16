import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PageType = {
  PackageLabel4X6: "PackageLabel_4x6",
  PackageLabel4X3: "PackageLabel_4x3",
  PackageLabelThermal: "PackageLabel_Thermal",
} as const;
export type PageType = (typeof PageType)[keyof typeof PageType] | (string & {});

export const pageTypeSchema: EnumSchema<PageType> = s.enumOf<PageType>(PageType);
