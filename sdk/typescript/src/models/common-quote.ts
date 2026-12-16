import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonCurrencyInternalSchema,
  commonCurrencySchema,
  type CommonCurrency,
} from "./common-currency.js";

/** The estimated shipping cost associated with the transportation option. */
export type CommonQuote = {
  /** The type and amount of currency. */
  cost: CommonCurrency;
  /**
   * The time at which this transportation option quote expires. In ISO 8601 datetime with pattern
   * `yyyy-MM-ddTHH:mm:ss.sssZ`.
   */
  expiration?: Date;
  /** Voidable until timestamp. */
  voidableUntil?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonQuoteProperties: s.Shape<CommonQuote> = {
  cost: commonCurrencyInternalSchema,
  expiration: s.optional(s.dateTime()),
  voidableUntil: s.optional(s.dateTime()),
};

export const commonQuoteInternalSchema: Schema<CommonQuote> = s.object<CommonQuote>(commonQuoteProperties, {
  additionalProperties: s.json(),
});

export const commonQuoteSchema: Schema<CommonQuote> = s.lazySchema(() =>
  s.object<CommonQuote>(
    {
      ...commonQuoteProperties,
      cost: commonCurrencySchema,
    },
    { additionalProperties: s.json() },
  ),
);
