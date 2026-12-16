import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ContentTypeUploadsFeedDocuments = {
  TextXmlCharsetUtf8: "text/xml; charset=UTF-8",
  TextTabSeparatedValuesCharsetUtf8: "text/tab-separated-values; charset=UTF-8",
  ApplicationJsonCharsetUtf8: "application/json; charset=UTF-8",
  ApplicationOctetStream: "application/octet-stream",
} as const;
export type ContentTypeUploadsFeedDocuments =
  | (typeof ContentTypeUploadsFeedDocuments)[keyof typeof ContentTypeUploadsFeedDocuments]
  | (string & {});

export const contentTypeUploadsFeedDocumentsSchema: EnumSchema<ContentTypeUploadsFeedDocuments> =
  s.enumOf<ContentTypeUploadsFeedDocuments>(ContentTypeUploadsFeedDocuments);
