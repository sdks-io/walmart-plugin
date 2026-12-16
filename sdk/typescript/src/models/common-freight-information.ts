import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonCurrencyInternalSchema,
  commonCurrencySchema,
  type CommonCurrency,
} from "./common-currency.js";

/** Freight information describes the SKUs that are in transit. */
export type CommonFreightInformation = {
  /** The type and amount of currency. */
  declaredValue?: CommonCurrency;
  /**
   * Freight class. Possible values: `NONE`, `FC_50`, `FC_55`, `FC_60`, `FC_65`, `FC_70`, `FC_77_5`,
   * `FC_85`, `FC_92_5`, `FC_100`, `FC_110`, `FC_125`, `FC_150`, `FC_175`, `FC_200`, `FC_250`,
   * `FC_300`, `FC_400`, `FC_500`.
   */
  freightClass?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonFreightInformationProperties: s.Shape<CommonFreightInformation> = {
  declaredValue: s.optional(s.lazy(() => commonCurrencyInternalSchema)),
  freightClass: s.optional(s.string()),
};

export const commonFreightInformationInternalSchema: Schema<CommonFreightInformation> =
  s.object<CommonFreightInformation>(commonFreightInformationProperties, { additionalProperties: s.json() });

export const commonFreightInformationSchema: Schema<CommonFreightInformation> = s.lazySchema(() =>
  s.object<CommonFreightInformation>(
    {
      ...commonFreightInformationProperties,
      declaredValue: s.optional(s.lazy(() => commonCurrencySchema)),
      freightClass: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
    },
    { additionalProperties: s.json() },
  ),
);
