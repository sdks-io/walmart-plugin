import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonRequestedUpdatesInternalSchema,
  commonRequestedUpdatesSchema,
  type CommonRequestedUpdates,
} from "./common-requested-updates.js";
import {
  commonTransportationOptionInternalSchema,
  commonTransportationOptionSchema,
  type CommonTransportationOption,
} from "./common-transportation-option.js";

/** Preview of the changes that will be applied to the shipment. */
export type CommonContentUpdatePreview = {
  /** Identifier of a content update preview. */
  contentUpdatePreviewId: string;
  /**
   * The time at which the content update expires. In ISO 8601 datetime format with pattern
   * `yyyy-MM-ddTHH:mm:ss.sssZ`.
   */
  expiration: Date;
  /** Objects that were included in the update request. */
  requestedUpdates: CommonRequestedUpdates;
  /** Contains information pertaining to a transportation option and the related carrier. */
  transportationOption: CommonTransportationOption;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonContentUpdatePreviewProperties: s.Shape<CommonContentUpdatePreview> = {
  contentUpdatePreviewId: s.string(),
  expiration: s.dateTime(),
  requestedUpdates: commonRequestedUpdatesInternalSchema,
  transportationOption: commonTransportationOptionInternalSchema,
};

export const commonContentUpdatePreviewInternalSchema: Schema<CommonContentUpdatePreview> =
  s.object<CommonContentUpdatePreview>(commonContentUpdatePreviewProperties, {
    additionalProperties: s.json(),
  });

export const commonContentUpdatePreviewSchema: Schema<CommonContentUpdatePreview> = s.lazySchema(() =>
  s.object<CommonContentUpdatePreview>(
    {
      ...commonContentUpdatePreviewProperties,
      contentUpdatePreviewId: s
        .string()
        .check(s.minLength(38), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      requestedUpdates: commonRequestedUpdatesSchema,
      transportationOption: commonTransportationOptionSchema,
    },
    { additionalProperties: s.json() },
  ),
);
