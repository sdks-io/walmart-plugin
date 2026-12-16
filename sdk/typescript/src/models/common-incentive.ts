import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonCurrencyInternalSchema,
  commonCurrencySchema,
  type CommonCurrency,
} from "./common-currency.js";

/** Contains details about cost related modifications to the placement cost. */
export type CommonIncentive = {
  /** Description of the incentive. */
  description: string;
  /** Target of the incentive. Possible values: 'Placement Services', 'Fulfillment Fee Discount'. */
  target: string;
  /** Type of incentive. Possible values: `FEE`, `DISCOUNT`. */
  type: string;
  /** The type and amount of currency. */
  value: CommonCurrency;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonIncentiveProperties: s.Shape<CommonIncentive> = {
  description: s.string(),
  target: s.string(),
  type: s.string(),
  value: commonCurrencyInternalSchema,
};

export const commonIncentiveInternalSchema: Schema<CommonIncentive> = s.object<CommonIncentive>(
  commonIncentiveProperties,
  { additionalProperties: s.json() },
);

export const commonIncentiveSchema: Schema<CommonIncentive> = s.lazySchema(() =>
  s.object<CommonIncentive>(
    {
      ...commonIncentiveProperties,
      description: s.string().check(s.minLength(1), s.maxLength(1024)),
      target: s.string().check(s.minLength(1), s.maxLength(1024)),
      type: s.string().check(s.minLength(1), s.maxLength(1024)),
      value: commonCurrencySchema,
    },
    { additionalProperties: s.json() },
  ),
);
