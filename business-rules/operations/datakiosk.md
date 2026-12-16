# DataKiosk

## `GET /data-kiosk/v4/queries` (`getQueries`)

- **silent**, state/values: A query's processingStatus is not DONE → dataDocuments is absent; it is present only when processingStatus is DONE. **Do:** Call getDocument only with a documentId from dataDocuments of a query whose processingStatus is DONE. Also: `getQuery`, `getDocument`. *(spec `spec/walmart-apis.json`; `getQuery.1`)*

## `POST /data-kiosk/v4/queries` (`createQuery`)

- **silent**, -/other: A query is submitted with createQuery → 202 The query is processed asynchronously; the response carries only queryId. **Do:** Save the queryId and poll getQuery until processingStatus is DONE, CANCELLED or FATAL. Also: `getQuery`. *(spec `spec/walmart-apis.json`; `createQuery.1`)*

## `GET /data-kiosk/v4/queries/{queryId}` (`getQuery`)

- **silent**, -/other: A query is submitted with createQuery → 202 The query is processed asynchronously; the response carries only queryId. **Do:** Save the queryId and poll getQuery until processingStatus is DONE, CANCELLED or FATAL. Also: `createQuery`. *(spec `spec/walmart-apis.json`; `createQuery.1`)*
- **silent**, state/values: A query's processingStatus is not DONE → dataDocuments is absent; it is present only when processingStatus is DONE. **Do:** Call getDocument only with a documentId from dataDocuments of a query whose processingStatus is DONE. Also: `getQueries`, `getDocument`. *(spec `spec/walmart-apis.json`; `getQuery.1`)*

## `GET /data-kiosk/v4/documents/{documentId}` (`getDocument`)

- **silent**, auth/other: getDocument returns a document → The response carries a pre-signed download URL. **Do:** Never log or expose the pre-signed URL; treat it as a credential. *(spec `spec/walmart-apis.json`; `getDocument.1`)*
- **silent**, state/values: A query's processingStatus is not DONE → dataDocuments is absent; it is present only when processingStatus is DONE. **Do:** Call getDocument only with a documentId from dataDocuments of a query whose processingStatus is DONE. Also: `getQuery`, `getQueries`. *(spec `spec/walmart-apis.json`; `getQuery.1`)*
- **silent**, -/values: The response has compressionAlgorithm set → The downloaded document is GZIP-compressed. **Do:** Decompress the downloaded bytes when compressionAlgorithm is GZIP, before parsing. Also: `getReportDocument`. *(spec `spec/walmart-apis.json`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/reports.md`; `getReportDocument.4`)*
