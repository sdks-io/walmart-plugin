import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** HTTP method used for the individual API request in the batch. */
export const HttpMethodEnum = {
  Get: "GET",
  Put: "PUT",
  Patch: "PATCH",
  Delete: "DELETE",
  Post: "POST",
} as const;
export type HttpMethodEnum = (typeof HttpMethodEnum)[keyof typeof HttpMethodEnum] | (string & {});

export const httpMethodEnumSchema: EnumSchema<HttpMethodEnum> = s.enumOf<HttpMethodEnum>(HttpMethodEnum);
