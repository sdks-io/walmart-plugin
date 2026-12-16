# WfsInventory

## `GET /v4/inventory/items/wfs` (`getWfsInventoryItems`)

- **loud**, limits/-: More than 50 seller SKUs are sent in skus → outcome not stated. **Do:** Send at most 50 SKUs in skus per request. *(spec `spec/walmart-apis.json`; docs `content/fulfillment/monitor-and-replenish.mdx`; docs `content/fulfillment/send-inventory-to-wfs.mdx`; `getWfsInventoryItems.2`)*
- **silent**, limits/other: pageSize is above 100 → The response carries X-RateLimit-Limit and X-RateLimit-Remaining headers. **Do:** When requesting more than 100 items per page, read X-RateLimit-Remaining and pace later calls by it. *(spec `spec/walmart-apis.json`; docs `content/(items-and-inventory)/inventory-and-pricing/index.mdx`; `getWfsInventoryItems.1`)*
- **silent**, -/lists: skus is not sent → All WFS items are returned. **Do:** Omit skus only when you want every WFS item, and page through them with nextToken. *(spec `spec/walmart-apis.json`; docs `content/fulfillment/monitor-and-replenish.mdx`; docs `content/fulfillment/send-inventory-to-wfs.mdx`; `getWfsInventoryItems.3`)*
- **silent**, -/values: inventoryAge is returned → days365Plus is the total of days365To450 and days450Plus, not a separate bucket. **Do:** Sum the age buckets without adding days365Plus to days365To450 and days450Plus. *(spec `spec/walmart-apis.json`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/inventory.md`; `getWfsInventoryItems.4`)*
