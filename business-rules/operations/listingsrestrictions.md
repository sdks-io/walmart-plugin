# ListingsRestrictions

## `GET /listings/v4/restrictions` (`getListingsRestrictions`)

- **silent**, -/values: getListingsRestrictions returns 200 → 200 The item may still be restricted; each restriction's reasons explain why, and an empty reasons array means not restricted. **Do:** Check restrictions[].reasons in every response and list the item only when the reasons are empty. *(spec `spec/walmart-apis.json`; docs `content/(items-and-inventory)/listings/index.mdx`; `getListingsRestrictions.1`)*
