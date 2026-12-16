---
title: "Walmart V3 → V4: Behaviour changes index"
---

# Behaviour changes: index

Every behaviour change in the guide. Details (V3, V4, impact, agent action) are on the area page. The protocol is in [index.md](index.md#raising-behaviour-changes).

- 🛑 **blocking**: V4 can't reproduce the V3 behaviour. Don't migrate that code path until the user decides.
- ⚠️ **lossy**: data or options the code used are gone. Migrate only if the code doesn't use them; otherwise raise and wait.
- ℹ️ **changed**: works differently. Migrate, and list it in the report.

| ID | Severity | Title | Page |
|---|---|---|---|
| [BC-AUTH-01](authorization.md#bc-auth-01) | ℹ️ changed | Delegated Access sellers must re-authorize with OAuth | [authorization.md](authorization.md) |
| [BC-FEED-01](feeds.md#bc-feed-01) | ℹ️ changed | Feed document format is not specified for V4 | [feeds.md](feeds.md) |
| [BC-FEED-02](feeds.md#bc-feed-02) | ⚠️ lossy | Per-item feed results not available as JSON | [feeds.md](feeds.md) |
| [BC-FEED-03](feeds.md#bc-feed-03) | ⚠️ lossy | Feed totals, progress and metadata dropped | [feeds.md](feeds.md) |
| [BC-FEED-04](feeds.md#bc-feed-04) | 🛑 blocking | Some V3 feed types stay on V3 | [feeds.md](feeds.md) |
| [BC-FEED-05](feeds.md#bc-feed-05) | 🛑 blocking | Item setup feed type is undetermined | [feeds.md](feeds.md) |
| [BC-FEED-06](feeds.md#bc-feed-06) | ⚠️ lossy | A failed feed carries no reason | [feeds.md](feeds.md) |
| [BC-FEED-07](feeds.md#bc-feed-07) | ⚠️ lossy | Global single-node inventory feeds lose the shipNode parameter | [feeds.md](feeds.md) |
| [BC-GLB-01](global-marketplace.md#bc-glb-01) | 🛑 blocking | Market ids for non-US markets are not documented | [global-marketplace.md](global-marketplace.md) |
| [BC-GLB-02](global-marketplace.md#bc-glb-02) | ℹ️ changed | One token per market | [global-marketplace.md](global-marketplace.md) |
| [BC-INV-01](inventory.md#bc-inv-01) | ℹ️ changed | Several quantities per node; the V3 quantity has no exact twin | [inventory.md](inventory.md) |
| [BC-INV-02](inventory.md#bc-inv-02) | ⚠️ lossy | Inventory available date can't be set | [inventory.md](inventory.md) |
| [BC-INV-03](inventory.md#bc-inv-03) | ℹ️ changed | Multi-node updates are capped at 10 entries and report per SKU | [inventory.md](inventory.md) |
| [BC-INV-04](inventory.md#bc-inv-04) | ⚠️ lossy | WFS inventory filters removed | [inventory.md](inventory.md) |
| [BC-INV-05](inventory.md#bc-inv-05) | ℹ️ changed | WFS inventory health is JSON, not a file | [inventory.md](inventory.md) |
| [BC-INV-06](inventory.md#bc-inv-06) | ℹ️ changed | Bulk inventory has two V4 routes with different limits | [inventory.md](inventory.md) |
| [BC-INV-07](inventory.md#bc-inv-07) | ℹ️ changed | Lag-time updates have two V4 routes | [inventory.md](inventory.md) |
| [BC-ITM-01](items.md#bc-itm-01) | ℹ️ changed | Published-status vocabulary changed | [items.md](items.md) |
| [BC-ITM-02](items.md#bc-itm-02) | ⚠️ lossy | Variant group data not returned for listings | [items.md](items.md) |
| [BC-ITM-03](items.md#bc-itm-03) | ⚠️ lossy | Identifiers and merchandising fields not returned in listing searches | [items.md](items.md) |
| [BC-ITM-04](items.md#bc-itm-04) | ⚠️ lossy | Walmart catalog search drops price, ratings and marketplace flags | [items.md](items.md) |
| [BC-ITM-05](items.md#bc-itm-05) | ℹ️ changed | Taxonomy uses names, not numeric ids; hierarchy changed | [items.md](items.md) |
| [BC-ITM-06](items.md#bc-itm-06) | ℹ️ changed | Item spec is per product type, not per feed type/version | [items.md](items.md) |
| [BC-NTF-01](notifications.md#bc-ntf-01) | 🛑 blocking | V4 notification bodies are not defined and event types are missing | [notifications.md](notifications.md) |
| [BC-NTF-02](notifications.md#bc-ntf-02) | 🛑 blocking | Webhook payloads Walmart sends are not specified for V4 | [notifications.md](notifications.md) |
| [BC-NTF-03](notifications.md#bc-ntf-03) | ℹ️ changed | Subscriptions can't be updated in place | [notifications.md](notifications.md) |
| [BC-ORD-18](orders.md#bc-ord-18) | 🛑 blocking | Return refunds need a purchase-order line and an amount | [orders.md](orders.md) |
| [BC-ORD-01](orders.md#bc-ord-01) | 🛑 blocking | Order lists can't be filtered by date | [orders.md](orders.md) |
| [BC-ORD-02](orders.md#bc-ord-02) | ⚠️ lossy | Order list filters removed, including the implicit SellerFulfilled-only default | [orders.md](orders.md) |
| [BC-ORD-03](orders.md#bc-ord-03) | ⚠️ lossy | Status filter moves from line level to order level | [orders.md](orders.md) |
| [BC-ORD-04](orders.md#bc-ord-04) | ⚠️ lossy | No total count in order lists | [orders.md](orders.md) |
| [BC-ORD-05](orders.md#bc-ord-05) | ⚠️ lossy | Ship-by / deliver-by dates and shipping method are not returned | [orders.md](orders.md) |
| [BC-ORD-06](orders.md#bc-ord-06) | ⚠️ lossy | Buyer phone is masked and buyer data needs another call | [orders.md](orders.md) |
| [BC-ORD-07](orders.md#bc-ord-07) | ⚠️ lossy | Charge, tax and refund breakdown not returned | [orders.md](orders.md) |
| [BC-ORD-08](orders.md#bc-ord-08) | ⚠️ lossy | Per-line status history and tracking not returned | [orders.md](orders.md) |
| [BC-ORD-09](orders.md#bc-ord-09) | ⚠️ lossy | Customer cancel intent not exposed | [orders.md](orders.md) |
| [BC-ORD-10](orders.md#bc-ord-10) | ℹ️ changed | Action responses no longer return the order; acknowledge needs lines | [orders.md](orders.md) |
| [BC-ORD-11](orders.md#bc-ord-11) | ⚠️ lossy | Carrier list narrowed; carrier name and tracking URL dropped | [orders.md](orders.md) |
| [BC-ORD-12](orders.md#bc-ord-12) | 🛑 blocking | Shipping method codes OneDay, WhiteGlove and Value not accepted | [orders.md](orders.md) |
| [BC-ORD-13](orders.md#bc-ord-13) | ⚠️ lossy | Cancellation reasons collapsed | [orders.md](orders.md) |
| [BC-ORD-14](orders.md#bc-ord-14) | 🛑 blocking | Refund model changed | [orders.md](orders.md) |
| [BC-ORD-15](orders.md#bc-ord-15) | ⚠️ lossy | Secondary order data removed | [orders.md](orders.md) |
| [BC-ORD-16](orders.md#bc-ord-16) | ⚠️ lossy | Ship request drops sellerOrderId, return address and cancel override | [orders.md](orders.md) |
| [BC-ORD-17](orders.md#bc-ord-17) | ℹ️ changed | Quantity splits with different tracking per line | [orders.md](orders.md) |
| [BC-ORD-19](orders.md#bc-ord-19) | ⚠️ lossy | Seller ship node not returned for seller-fulfilled orders | [orders.md](orders.md) |
| [BC-ORD-20](orders.md#bc-ord-20) | ⚠️ lossy | Post-shipment tracking correction not available | [orders.md](orders.md) |
| [BC-PAY-01](payments.md#bc-pay-01) | ℹ️ changed | Payments calls need an explicit partnerId | [payments.md](payments.md) |
| [BC-PAY-02](payments.md#bc-pay-02) | ⚠️ lossy | Settlement JSON rows are reduced to four fields | [payments.md](payments.md) |
| [BC-PAY-03](payments.md#bc-pay-03) | ℹ️ changed | Settlement dates become settlement periods | [payments.md](payments.md) |
| [BC-PAY-04](payments.md#bc-pay-04) | ℹ️ changed | Recon-report mapping differs between the V4 spec and Walmart's draft portal mapping | [payments.md](payments.md) |
| [BC-RPT-01](reports.md#bc-rpt-01) | ⚠️ lossy | Report versions, row filters and column selection have no documented V4 equivalent | [reports.md](reports.md) |
| [BC-RPT-02](reports.md#bc-rpt-02) | ⚠️ lossy | Schedules use fixed periods | [reports.md](reports.md) |
| [BC-RPT-03](reports.md#bc-rpt-03) | ℹ️ changed | Report downloads may be gzip-compressed | [reports.md](reports.md) |
| [BC-RPT-04](reports.md#bc-rpt-04) | ℹ️ changed | Schedules can't be updated in place | [reports.md](reports.md) |
| [BC-RPT-05](reports.md#bc-rpt-05) | ℹ️ changed | WFS inventory log becomes an async report | [reports.md](reports.md) |
| [BC-LBL-01](shipping-labels.md#bc-lbl-01) | ℹ️ changed | Labels need explicit ship-to addresses | [shipping-labels.md](shipping-labels.md) |
| [BC-LBL-02](shipping-labels.md#bc-lbl-02) | ⚠️ lossy | Package type, line numbers, deliver-by date and add-on names not accepted | [shipping-labels.md](shipping-labels.md) |
| [BC-LBL-03](shipping-labels.md#bc-lbl-03) | ℹ️ changed | Shipments are addressed by shipmentId | [shipping-labels.md](shipping-labels.md) |
| [BC-LBL-04](shipping-labels.md#bc-lbl-04) | ℹ️ changed | Label bytes come back in the purchase response | [shipping-labels.md](shipping-labels.md) |
| [BC-LBL-05](shipping-labels.md#bc-lbl-05) | ℹ️ changed | Label cancellation can be pending or rejected | [shipping-labels.md](shipping-labels.md) |
| [BC-SET-01](shipping-settings.md#bc-set-01) | ⚠️ lossy | Ship-node settings not carried by supply sources | [shipping-settings.md](shipping-settings.md) |
| [BC-SET-02](shipping-settings.md#bc-set-02) | ℹ️ changed | Template update is a full replace | [shipping-settings.md](shipping-settings.md) |
| [BC-SET-03](shipping-settings.md#bc-set-03) | ⚠️ lossy | Partner profile reduced to the seller account | [shipping-settings.md](shipping-settings.md) |
| [BC-INB-01](wfs-inbound.md#bc-inb-01) | 🛑 blocking | Inbound shipments become a multi-step plan with choices | [wfs-inbound.md](wfs-inbound.md) |
| [BC-INB-02](wfs-inbound.md#bc-inb-02) | ℹ️ changed | Plan-scoped operations need the plan id; V3 shipments have none | [wfs-inbound.md](wfs-inbound.md) |
| [BC-INB-03](wfs-inbound.md#bc-inb-03) | ⚠️ lossy | Inbound add-on services and Walmart-side prep not modelled | [wfs-inbound.md](wfs-inbound.md) |
| [BC-INB-04](wfs-inbound.md#bc-inb-04) | ℹ️ changed | Inbound labels are paged, short-lived download links | [wfs-inbound.md](wfs-inbound.md) |
| [BC-INB-05](wfs-inbound.md#bc-inb-05) | 🛑 blocking | V4 needs data the V3 integration may not have | [wfs-inbound.md](wfs-inbound.md) |
| [BC-INB-06](wfs-inbound.md#bc-inb-06) | ℹ️ changed | No duplicate protection on plan creation | [wfs-inbound.md](wfs-inbound.md) |
| [BC-INB-07](wfs-inbound.md#bc-inb-07) | ℹ️ changed | Tracking numbers must be tied to boxes | [wfs-inbound.md](wfs-inbound.md) |
| [BC-INB-08](wfs-inbound.md#bc-inb-08) | ℹ️ changed | Transportation options include more than Walmart's preferred carrier | [wfs-inbound.md](wfs-inbound.md) |
| [BC-OUT-01](wfs-outbound.md#bc-out-01) | ⚠️ lossy | Sales channel, charges and confirmation flags not accepted | [wfs-outbound.md](wfs-outbound.md) |
| [BC-OUT-02](wfs-outbound.md#bc-out-02) | ℹ️ changed | One address and one speed per order | [wfs-outbound.md](wfs-outbound.md) |
| [BC-OUT-03](wfs-outbound.md#bc-out-03) | ⚠️ lossy | Partial (line-level) cancellation not available | [wfs-outbound.md](wfs-outbound.md) |
| [BC-OUT-04](wfs-outbound.md#bc-out-04) | ⚠️ lossy | Fulfillment-order search filters removed | [wfs-outbound.md](wfs-outbound.md) |
