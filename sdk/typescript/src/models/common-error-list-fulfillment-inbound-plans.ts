import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonErrorFulfillmentInboundPlansInternalSchema,
  commonErrorFulfillmentInboundPlansSchema,
  type CommonErrorFulfillmentInboundPlans,
} from "./common-error-fulfillment-inbound-plans.js";

/** A list of error responses returned when a request is unsuccessful. */
export type CommonErrorListFulfillmentInboundPlans = {
  /**
   * URI reference identifying the problem type (RFC 9457 section 3.1.1). `about:blank` means the
   * problem has no semantics beyond its HTTP status code.
   */
  type?: string;
  /**
   * Short, human-readable summary of the problem type (RFC 9457 section 3.1.3). For `about:blank`
   * this is the HTTP status phrase.
   */
  title?: string;
  /**
   * HTTP status code for this occurrence; always equal to the response status (RFC 9457 section
   * 3.1.2).
   */
  status?: number;
  /**
   * Human-readable explanation specific to this occurrence (RFC 9457 section 3.1.4). Use the
   * `errors` member, not this text, to decide what to do programmatically.
   */
  detail?: string;
  /**
   * URI reference identifying this occurrence of the problem (RFC 9457 section 3.1.5), typically
   * the request path.
   */
  instance?: string;
  /** List of errors. */
  errors: CommonErrorFulfillmentInboundPlans[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonErrorListFulfillmentInboundPlansProperties: s.Shape<CommonErrorListFulfillmentInboundPlans> = {
  type: s.optional(s.string()),
  title: s.optional(s.string()),
  status: s.optional(s.int()),
  detail: s.optional(s.string()),
  instance: s.optional(s.string()),
  errors: s.array(s.lazy(() => commonErrorFulfillmentInboundPlansInternalSchema)),
};

export const commonErrorListFulfillmentInboundPlansInternalSchema: Schema<CommonErrorListFulfillmentInboundPlans> =
  s.object<CommonErrorListFulfillmentInboundPlans>(commonErrorListFulfillmentInboundPlansProperties, {
    additionalProperties: s.json(),
  });

export const commonErrorListFulfillmentInboundPlansSchema: Schema<CommonErrorListFulfillmentInboundPlans> =
  s.lazySchema(() =>
    s.object<CommonErrorListFulfillmentInboundPlans>(
      {
        ...commonErrorListFulfillmentInboundPlansProperties,
        type: s.optional(s.string().check(s.uriReference())),
        status: s.optional(s.int().check(s.gte(100), s.lte(599))),
        instance: s.optional(s.string().check(s.uriReference())),
        errors: s.array(s.lazy(() => commonErrorFulfillmentInboundPlansSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
