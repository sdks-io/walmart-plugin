import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commonDocumentDownloadSchema, type CommonDocumentDownload } from "./common-document-download.js";

/**
 * The `getBillOfLading` response. Wraps the shared `DocumentDownload` shape (same one used by
 * `getDeliveryChallanDocument`) rather than a bespoke envelope, since upstream's payload is
 * likewise just a single signed download URL.
 */
export type GetBillOfLadingResponse = {
  /** Resource to download the requested document. */
  documentDownload: CommonDocumentDownload;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBillOfLadingResponseSchema: Schema<GetBillOfLadingResponse> =
  s.object<GetBillOfLadingResponse>(
    {
      documentDownload: commonDocumentDownloadSchema,
    },
    { additionalProperties: s.json() },
  );
