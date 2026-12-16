# sales

## `GET /sales/v4/orderMetrics` (`getOrderMetrics`)

- **loud**, other/-: marketplaceIds holds more than one marketplace → outcome not stated. **Do:** Send exactly one marketplace in marketplaceIds, and make one call per marketplace. *(spec `spec/walmart-apis.json`; `getOrderMetrics.1`)*
- **loud**, other/-: interval is not two absolute ISO 8601 times (Z or offset notation) separated by two hyphens → outcome not stated. **Do:** Send interval as start--end with both times in Z or offset notation. *(spec `spec/walmart-apis.json`; `getOrderMetrics.2`)*
- **loud**, other/-: granularity is greater than Hour and granularityTimeZone is not sent → outcome not stated. **Do:** Send granularityTimeZone whenever granularity is Day, Week, Month, Year or Total. *(spec `spec/walmart-apis.json`; `getOrderMetrics.4`)*
- **loud**, other/-: granularityTimeZone does not match the offset of interval → outcome not stated. **Do:** Send granularityTimeZone UTC when interval uses Z notation, and otherwise an IANA zone whose offset matches the interval's. *(spec `spec/walmart-apis.json`; `getOrderMetrics.5`)*
- **loud**, limits/-: granularity is Hour and the interval reaches more than 30 days from now → outcome not stated. **Do:** Keep hourly intervals within 30 days from now, and use a larger granularity for older data. *(spec `spec/walmart-apis.json`; `getOrderMetrics.7`)*
- **loud**, limits/-: granularity is not Hour and the interval reaches more than 2 years from now → outcome not stated. **Do:** Keep the interval within 2 years from now. *(spec `spec/walmart-apis.json`; `getOrderMetrics.8`)*
- **loud**, other/errors: The request sends both asin and sku → outcome not stated. **Do:** Send at most one of asin and sku. *(spec `spec/walmart-apis.json`; `getOrderMetrics.12`)*
- **silent**, -/values: Order metrics are requested for an interval → The first date of the interval is inclusive and the second is exclusive. **Do:** Set the interval end to the moment after the last period you want included. *(spec `spec/walmart-apis.json`; `getOrderMetrics.3`)*
- **silent**, -/values: granularity is Day or larger → Day boundaries are computed in granularityTimeZone, accounting for daylight saving time. **Do:** Choose granularityTimeZone as the zone whose calendar days the metrics must follow. *(spec `spec/walmart-apis.json`; `getOrderMetrics.6`)*
- **silent**, -/values: The interval start or end does not align with the granularity → The head and tail of the response interval contain partial data. **Do:** Align interval start and end with granularity boundaries, or treat the first and last buckets as partial. *(spec `spec/walmart-apis.json`; `getOrderMetrics.9`)*
- **silent**, -/values: granularity is Total → One set of metrics aggregated over the entire interval is returned. **Do:** Use granularity Total to get a single aggregate for the whole interval. *(spec `spec/walmart-apis.json`; `getOrderMetrics.10`)*
- **silent**, -/values: granularity is Week and firstDayOfWeek is not sent → Weeks start on Monday. **Do:** Send firstDayOfWeek Sunday when weeks must start on Sunday. *(spec `spec/walmart-apis.json`; `getOrderMetrics.11`)*
