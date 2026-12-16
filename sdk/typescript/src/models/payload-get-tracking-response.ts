import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSchema, type Event } from "./event.js";
import { proofOfDeliverySchema, type ProofOfDelivery } from "./proof-of-delivery.js";
import { trackingSummarySchema, type TrackingSummary } from "./tracking-summary.js";

export type PayloadGetTrackingResponse = {
  trackingId?: string;
  alternateLegTrackingId?: string;
  eventHistory?: Event[];
  promisedDeliveryDate?: Date;
  summary?: TrackingSummary;
  proofOfDelivery?: ProofOfDelivery;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const payloadGetTrackingResponseSchema: Schema<PayloadGetTrackingResponse> =
  s.object<PayloadGetTrackingResponse>(
    {
      trackingId: s.optional(s.string()),
      alternateLegTrackingId: s.optional(s.string()),
      eventHistory: s.optional(s.array(s.lazy(() => eventSchema))),
      promisedDeliveryDate: s.optional(s.dateTime()),
      summary: s.optional(s.lazy(() => trackingSummarySchema)),
      proofOfDelivery: s.optional(s.lazy(() => proofOfDeliverySchema)),
    },
    { additionalProperties: s.json() },
  );
