import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { marketplaceSchema, type Marketplace } from "./marketplace.js";
import { participationSchema, type Participation } from "./participation.js";

export type MarketplaceParticipation = {
  marketplace?: Marketplace;
  participation?: Participation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketplaceParticipationSchema: Schema<MarketplaceParticipation> =
  s.object<MarketplaceParticipation>(
    {
      marketplace: s.optional(s.lazy(() => marketplaceSchema)),
      participation: s.optional(s.lazy(() => participationSchema)),
    },
    { additionalProperties: s.json() },
  );
