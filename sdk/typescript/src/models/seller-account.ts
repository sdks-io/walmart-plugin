import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountStatusSchema, type AccountStatus } from "./account-status.js";
import { sellerTypeSchema, type SellerType } from "./seller-type.js";

export type SellerAccount = {
  sellerId?: string;
  businessName?: string;
  email?: string;
  accountStatus?: AccountStatus;
  sellerType?: SellerType;
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const sellerAccountProperties: s.Shape<SellerAccount> = {
  sellerId: s.optional(s.string()),
  businessName: s.optional(s.string()),
  email: s.optional(s.string()),
  accountStatus: s.optional(s.lazy(() => accountStatusSchema)),
  sellerType: s.optional(s.lazy(() => sellerTypeSchema)),
  createdAt: s.optional(s.dateTime()),
};

export const sellerAccountInternalSchema: Schema<SellerAccount> = s.object<SellerAccount>(
  sellerAccountProperties,
  { additionalProperties: s.json() },
);

export const sellerAccountSchema: Schema<SellerAccount> = s.lazySchema(() =>
  s.object<SellerAccount>(
    {
      ...sellerAccountProperties,
      email: s.optional(s.string().check(s.email())),
    },
    { additionalProperties: s.json() },
  ),
);
