import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  marketplaceParticipationSchema,
  type MarketplaceParticipation,
} from "./marketplace-participation.js";

export type GetMarketplaceParticipationsResponse = {
  payload?: MarketplaceParticipation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMarketplaceParticipationsResponseSchema: Schema<GetMarketplaceParticipationsResponse> =
  s.object<GetMarketplaceParticipationsResponse>(
    {
      payload: s.optional(s.array(s.lazy(() => marketplaceParticipationSchema))),
    },
    { additionalProperties: s.json() },
  );
