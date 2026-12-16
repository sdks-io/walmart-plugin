# MerchantFulfillment

## `POST /mfn/v4/shipments` (`createShipment`)

- **silent**, -/side-effects: A shipment is created → A shipping label is purchased from the selected carrier. **Do:** Call createShipment once per package you will actually ship, since each call buys a label. *(spec `spec/walmart-apis.json`; `createShipment.1`)*
