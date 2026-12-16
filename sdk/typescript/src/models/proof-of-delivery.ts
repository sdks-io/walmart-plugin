import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProofOfDelivery = {
  deliveredTime?: Date;
  recipientName?: string;
  /** Base64-encoded signature image bytes. */
  signatureImage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proofOfDeliverySchema: Schema<ProofOfDelivery> = s.object<ProofOfDelivery>(
  {
    deliveredTime: s.optional(s.dateTime()),
    recipientName: s.optional(s.string()),
    signatureImage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
