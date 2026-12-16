import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonBoxInputInternalSchema,
  commonBoxInputSchema,
  type CommonBoxInput,
} from "./common-box-input.js";

/** Packing information for the inbound plan. */
export type CommonPackageGroupingInput = {
  /** Box level information being provided. */
  boxes: CommonBoxInput[];
  /**
   * The ID of the `packingGroup` that packages are grouped according to. Provide before placement
   * confirmation.
   */
  packingGroupId?: string;
  /**
   * The ID of the shipment that packages are grouped according to. Provide after placement
   * confirmation.
   */
  shipmentId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonPackageGroupingInputProperties: s.Shape<CommonPackageGroupingInput> = {
  boxes: s.array(s.lazy(() => commonBoxInputInternalSchema)),
  packingGroupId: s.optional(s.string()),
  shipmentId: s.optional(s.string()),
};

export const commonPackageGroupingInputInternalSchema: Schema<CommonPackageGroupingInput> =
  s.object<CommonPackageGroupingInput>(commonPackageGroupingInputProperties, {
    additionalProperties: s.json(),
  });

export const commonPackageGroupingInputSchema: Schema<CommonPackageGroupingInput> = s.lazySchema(() =>
  s.object<CommonPackageGroupingInput>(
    {
      ...commonPackageGroupingInputProperties,
      boxes: s.array(s.lazy(() => commonBoxInputSchema)).check(s.minLength(1), s.maxLength(5000)),
      packingGroupId: s.optional(
        s.string().check(s.minLength(38), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      ),
      shipmentId: s.optional(s.string().check(s.minLength(1), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$"))),
    },
    { additionalProperties: s.json() },
  ),
);
