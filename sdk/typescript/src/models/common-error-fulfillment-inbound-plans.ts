import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Error object containing information about what went wrong. */
export type CommonErrorFulfillmentInboundPlans = {
  /** An error code that identifies the type of error that occurred. */
  code: string;
  /** A message that describes the error condition. */
  message: string;
  /** Additional details that can help the caller understand or fix the issue. */
  details?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonErrorFulfillmentInboundPlansProperties: s.Shape<CommonErrorFulfillmentInboundPlans> = {
  code: s.string(),
  message: s.string(),
  details: s.optional(s.string()),
};

export const commonErrorFulfillmentInboundPlansInternalSchema: Schema<CommonErrorFulfillmentInboundPlans> =
  s.object<CommonErrorFulfillmentInboundPlans>(commonErrorFulfillmentInboundPlansProperties, {
    additionalProperties: s.json(),
  });

export const commonErrorFulfillmentInboundPlansSchema: Schema<CommonErrorFulfillmentInboundPlans> =
  s.lazySchema(() =>
    s.object<CommonErrorFulfillmentInboundPlans>(
      {
        ...commonErrorFulfillmentInboundPlansProperties,
        code: s.string().check(s.minLength(1), s.maxLength(256)),
        message: s.string().check(s.minLength(1), s.maxLength(2048)),
        details: s.optional(s.string().check(s.minLength(0), s.maxLength(8192))),
      },
      { additionalProperties: s.json() },
    ),
  );
