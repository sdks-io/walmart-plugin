import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dpiSchema, type Dpi } from "./dpi.js";
import { formatShippingSchema, type FormatShipping } from "./format-shipping.js";
import { pageLayoutSchema, type PageLayout } from "./page-layout.js";
import { sizeSchema, type Size } from "./size.js";

export type RequestedDocumentSpecification = {
  format: FormatShipping;
  size: Size;
  dpi: Dpi;
  pageLayout?: PageLayout;
  needFileJoining?: boolean;
  /**
   * Optional list of additional print specs (customs forms, invoice attachments, etc). Compressed
   * shape; full fidelity tracked in a follow-up PR.
   */
  printOptions?: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestedDocumentSpecificationSchema: Schema<RequestedDocumentSpecification> =
  s.object<RequestedDocumentSpecification>(
    {
      format: formatShippingSchema,
      size: sizeSchema,
      dpi: dpiSchema,
      pageLayout: s.optional(s.lazy(() => pageLayoutSchema)),
      needFileJoining: s.optional(s.boolean()),
      printOptions: s.optional(s.array(s.record(s.string(), s.unknown()))),
    },
    { additionalProperties: s.json() },
  );
