---
title: "Walmart Marketplace V3 → V4 migration guide (for agents)"
---

# Walmart Marketplace V3 → V4 migration guide

This guide is for coding agents migrating a codebase from Walmart Marketplace **V3** (raw HTTP; V3 has no SDK) to **V4** (through the V4 SDK in this context plugin). It covers every V3 operation: what replaces it, how its parameters, fields and values translate, and which **behaviour changes** must go to the user.

**Your job:** migrate endpoints and the API usage flow. **Not your job:** changing what the application does. When V4 can't reproduce what the V3 code did, raise it with the user (see [Raising behaviour changes](#raising-behaviour-changes)). Don't work around it.

## Pages

| Page | Read it when |
|---|---|
| [conventions.md](conventions.md) | Always, first. Auth, hosts, headers, pagination, errors, data types, async patterns, SDK setup. |
| [finding-v3-calls.md](finding-v3-calls.md) | Building the inventory of V3 calls (C#, Python, TypeScript). |
| [orders.md](orders.md) | Orders: list, get, acknowledge, ship, cancel, refund. |
| [items.md](items.md) | Items/listings, catalog search, retire, taxonomy, item spec. |
| [inventory.md](inventory.md) | Inventory (single/multi-node, WFS) and lag time. |
| [feeds.md](feeds.md) | Feed submission and feed status. |
| [pricing.md](pricing.md) | Prices, promotions, repricer (mostly stay on V3). |
| [reports.md](reports.md) | On-request reports, schedules, WFS inventory log. |
| [payments.md](payments.md) | Recon/settlement reports, tax forms. |
| [notifications.md](notifications.md) | Webhook subscriptions. |
| [shipping-settings.md](shipping-settings.md) | Ship nodes → supply sources, shipping templates, partner profile. |
| [shipping-labels.md](shipping-labels.md) | Ship with Walmart labels → V4 Shipping. |
| [wfs-outbound.md](wfs-outbound.md) | WFS multichannel fulfillment orders. |
| [wfs-inbound.md](wfs-inbound.md) | WFS inbound shipments → inbound plans (workflow redesign). |
| [authorization.md](authorization.md) | Token endpoint; keeping V3 tokens alongside V4. |
| [global-marketplace.md](global-marketplace.md) | The code uses `WM_MARKET` / Global Marketplace. |
| [stay-on-v3.md](stay-on-v3.md) | Returns and other V3 areas that stay on V3. |
| [no-v4-equivalent.md](no-v4-equivalent.md) | Every V3 call that stays on V3. |
| [new-in-v4.md](new-in-v4.md) | V4-only capabilities, and V4 operations to avoid. |
| [behavior-changes.md](behavior-changes.md) | Index of every behaviour change by ID. |

## Procedure

### Step 1: Inventory

Find every V3 call ([finding-v3-calls.md](finding-v3-calls.md)). For each one record: file and function, HTTP method and V3 path, which fields of the request it sets and which fields of the response the code reads, and the workflow it belongs to (e.g. "order sync job").

Then look each call up by method + path in the **Operation map** of its area page, or in [no-v4-equivalent.md](no-v4-equivalent.md). Every V3 operation appears in exactly one of them. Classify each call:

- **Migrate**: it has a V4 mapping and none of its behaviour changes are blocking for the fields this code uses.
- **Blocked**: a 🛑 blocking behaviour change applies, or a ⚠️ lossy one touches a field or option this code uses.
- **Stays on V3**: listed in [no-v4-equivalent.md](no-v4-equivalent.md).

### Step 2: Show the plan before editing

Before changing code, give the user the inventory and classification, plus every behaviour change that applies (deduplicated by ID). Ask about the blocked items. Walmart supports migrating **one workflow at a time** with V3 and V4 side by side; propose an order (e.g. auth and client setup first, then reads, then writes).

### Step 3: Migrate, one workflow at a time

For each call classified **Migrate**:

1. Apply [conventions.md](conventions.md) once in the client layer: SDK client per market, auth, no V3 headers, error handling, pagination helper.
2. Replace the V3 call with the V4 operation(s) from the area page. Follow the operation's **notes**: they carry required extra calls (e.g. fetch lines before acknowledging) and changed ids.
3. Translate **parameters, request fields and response fields** with the tables. Every V3 field the code touches must appear in the table:
   - **V4 field given** → use it, applying the "How" column (type/format conversions, value tables).
   - **none** with a BC → the behaviour change applies; see Raising behaviour changes.
   - **none** with only a note → the note says what to do.
   - A field **not in the table** → don't guess. Mark it with `TODO(v4-migration): no mapping for <field>` and list it in the report.
4. Translate enum values **only** with the area page's value tables. A value mapped to **none** has no V4 equivalent; never substitute a "close" value.
5. Keep the application's own types and interfaces stable. Convert at the API boundary (dates, money, quantities, ids) so callers are unchanged.
6. Keep V3 code paths that other, not-yet-migrated workflows still use.

**Confidence.** Mappings and fields marked `confidence: low` or `medium` are best available readings of the specs. Use them, but add `// TODO(v4-migration): verify <what>` at that line and list them in the report.

### Step 4: Verify

- Build, and run the existing tests. Update fixtures to V4 shapes; don't delete assertions about business behaviour.
- For every migrated call, check the request it now builds against the area page tables (all required V4 fields set; no V3-only fields left).
- Search again for the V3 signals in [finding-v3-calls.md](finding-v3-calls.md). Anything left must be on the "stays on V3" or "blocked" list.

### Step 5: Report

Finish with a migration report containing:

1. **Migrated**: V3 call → V4 operation, file(s).
2. **Stays on V3**: call, reason (from [no-v4-equivalent.md](no-v4-equivalent.md)).
3. **Blocked, waiting for the user**: call, behaviour change ID(s), the question to answer.
4. **Behaviour changes applied** (changed / lossy that were accepted), by ID.
5. **TODO(v4-migration) markers**: low-confidence mappings and unmapped fields, with file:line.
6. **New in V4 opportunities** relevant to this code ([new-in-v4.md](new-in-v4.md)). Mention them only; don't adopt them.

## Raising behaviour changes

Each area page ends with behaviour changes (IDs like `BC-ORD-01`). A behaviour change **applies** when the code uses the operation, parameter, field or value it names. For each applicable change:

| Severity | What you do |
|---|---|
| 🛑 **blocking** | Don't migrate that code path. Leave it on V3. Ask the user, quoting the ID, the V3 behaviour, the V4 behaviour, and the impact on *this* code. |
| ⚠️ **lossy** | If the code uses the lost data/option: treat it as blocking. If it doesn't: migrate and list the ID in the report. |
| ℹ️ **changed** | Migrate, follow the "Agent action", and list the ID in the report. |

Never silently drop a field, filter, value or call the code relied on. Never emulate a removed server feature (e.g. full scans plus client-side filtering, synthesized totals, default dates or carrier codes) without the user's approval. Removing or replacing a V3 call that has no V4 equivalent is itself a behaviour change.

## How the guide decides (precedence)

1. **The V4 specs** (the SDK is generated from them) decide wire facts: operations, fields, types, enums and "not supported" notes.
2. **Walmart's V3→V4 mapping** (draft, on the developer portal) decides whether an area moves to V4 or **stays on V3**. Where it says "stays on V3 / not in V4 yet", the guide keeps the call on V3, even if a similar V4 feed type or operation exists.
3. Where Walmart's draft mapping names a different V4 operation than the specs support, the guide follows the specs and records a behaviour change for the user (e.g. BC-PAY-04).
4. The V3 side comes from Walmart's V3 OpenAPI specs (US Marketplace), plus the Global Marketplace specs for cross-border code.
