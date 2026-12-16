# messaging

## `GET /messaging/v4/orders/{sp-apiOrderId}` (`getMessagingActionsForOrder`)

- **loud**, limits/-: The request sends more than one value in marketplaceIds → outcome not stated. **Do:** Send exactly one marketplace in marketplaceIds: the one the order was placed in. Also: `GetAttributes`, `confirmCustomizationDetails`, `createConfirmDeliveryDetails`, `createConfirmOrderDetails`, `createConfirmServiceDetails`, `createDigitalAccessKey`, `sendInvoice`, `createLegalDisclosure`, `createUnexpectedProblem`, `CreateWarranty`. *(spec `spec/walmart-apis.json`; `getMessagingActionsForOrder.1`)*

## `GET /messaging/v4/orders/{sp-apiOrderId}/attributes` (`GetAttributes`)

- **loud**, limits/-: The request sends more than one value in marketplaceIds → outcome not stated. **Do:** Send exactly one marketplace in marketplaceIds: the one the order was placed in. Also: `getMessagingActionsForOrder`, `confirmCustomizationDetails`, `createConfirmDeliveryDetails`, `createConfirmOrderDetails`, `createConfirmServiceDetails`, `createDigitalAccessKey`, `sendInvoice`, `createLegalDisclosure`, `createUnexpectedProblem`, `CreateWarranty`. *(spec `spec/walmart-apis.json`; `getMessagingActionsForOrder.1`)*

## `POST /messaging/v4/orders/{sp-apiOrderId}/messages/confirmCustomizationDetails` (`confirmCustomizationDetails`)

- **loud**, limits/-: The request sends more than one value in marketplaceIds → outcome not stated. **Do:** Send exactly one marketplace in marketplaceIds: the one the order was placed in. Also: `getMessagingActionsForOrder`, `GetAttributes`, `createConfirmDeliveryDetails`, `createConfirmOrderDetails`, `createConfirmServiceDetails`, `createDigitalAccessKey`, `sendInvoice`, `createLegalDisclosure`, `createUnexpectedProblem`, `CreateWarranty`. *(spec `spec/walmart-apis.json`; `getMessagingActionsForOrder.1`)*

## `POST /messaging/v4/orders/{sp-apiOrderId}/messages/confirmDeliveryDetails` (`createConfirmDeliveryDetails`)

- **loud**, limits/-: The request sends more than one value in marketplaceIds → outcome not stated. **Do:** Send exactly one marketplace in marketplaceIds: the one the order was placed in. Also: `getMessagingActionsForOrder`, `GetAttributes`, `confirmCustomizationDetails`, `createConfirmOrderDetails`, `createConfirmServiceDetails`, `createDigitalAccessKey`, `sendInvoice`, `createLegalDisclosure`, `createUnexpectedProblem`, `CreateWarranty`. *(spec `spec/walmart-apis.json`; `getMessagingActionsForOrder.1`)*

## `POST /messaging/v4/orders/{sp-apiOrderId}/messages/confirmOrderDetails` (`createConfirmOrderDetails`)

- **loud**, limits/-: The request sends more than one value in marketplaceIds → outcome not stated. **Do:** Send exactly one marketplace in marketplaceIds: the one the order was placed in. Also: `getMessagingActionsForOrder`, `GetAttributes`, `confirmCustomizationDetails`, `createConfirmDeliveryDetails`, `createConfirmServiceDetails`, `createDigitalAccessKey`, `sendInvoice`, `createLegalDisclosure`, `createUnexpectedProblem`, `CreateWarranty`. *(spec `spec/walmart-apis.json`; `getMessagingActionsForOrder.1`)*

## `POST /messaging/v4/orders/{sp-apiOrderId}/messages/confirmServiceDetails` (`createConfirmServiceDetails`)

- **loud**, limits/-: The request sends more than one value in marketplaceIds → outcome not stated. **Do:** Send exactly one marketplace in marketplaceIds: the one the order was placed in. Also: `getMessagingActionsForOrder`, `GetAttributes`, `confirmCustomizationDetails`, `createConfirmDeliveryDetails`, `createConfirmOrderDetails`, `createDigitalAccessKey`, `sendInvoice`, `createLegalDisclosure`, `createUnexpectedProblem`, `CreateWarranty`. *(spec `spec/walmart-apis.json`; `getMessagingActionsForOrder.1`)*

## `POST /messaging/v4/orders/{sp-apiOrderId}/messages/digitalAccessKey` (`createDigitalAccessKey`)

- **loud**, limits/-: The request sends more than one value in marketplaceIds → outcome not stated. **Do:** Send exactly one marketplace in marketplaceIds: the one the order was placed in. Also: `getMessagingActionsForOrder`, `GetAttributes`, `confirmCustomizationDetails`, `createConfirmDeliveryDetails`, `createConfirmOrderDetails`, `createConfirmServiceDetails`, `sendInvoice`, `createLegalDisclosure`, `createUnexpectedProblem`, `CreateWarranty`. *(spec `spec/walmart-apis.json`; `getMessagingActionsForOrder.1`)*

## `POST /messaging/v4/orders/{sp-apiOrderId}/messages/invoice` (`sendInvoice`)

- **loud**, limits/-: The request sends more than one value in marketplaceIds → outcome not stated. **Do:** Send exactly one marketplace in marketplaceIds: the one the order was placed in. Also: `getMessagingActionsForOrder`, `GetAttributes`, `confirmCustomizationDetails`, `createConfirmDeliveryDetails`, `createConfirmOrderDetails`, `createConfirmServiceDetails`, `createDigitalAccessKey`, `createLegalDisclosure`, `createUnexpectedProblem`, `CreateWarranty`. *(spec `spec/walmart-apis.json`; `getMessagingActionsForOrder.1`)*

## `POST /messaging/v4/orders/{sp-apiOrderId}/messages/legalDisclosure` (`createLegalDisclosure`)

- **loud**, limits/-: The request sends more than one value in marketplaceIds → outcome not stated. **Do:** Send exactly one marketplace in marketplaceIds: the one the order was placed in. Also: `getMessagingActionsForOrder`, `GetAttributes`, `confirmCustomizationDetails`, `createConfirmDeliveryDetails`, `createConfirmOrderDetails`, `createConfirmServiceDetails`, `createDigitalAccessKey`, `sendInvoice`, `createUnexpectedProblem`, `CreateWarranty`. *(spec `spec/walmart-apis.json`; `getMessagingActionsForOrder.1`)*

## `POST /messaging/v4/orders/{sp-apiOrderId}/messages/unexpectedProblem` (`createUnexpectedProblem`)

- **loud**, limits/-: The request sends more than one value in marketplaceIds → outcome not stated. **Do:** Send exactly one marketplace in marketplaceIds: the one the order was placed in. Also: `getMessagingActionsForOrder`, `GetAttributes`, `confirmCustomizationDetails`, `createConfirmDeliveryDetails`, `createConfirmOrderDetails`, `createConfirmServiceDetails`, `createDigitalAccessKey`, `sendInvoice`, `createLegalDisclosure`, `CreateWarranty`. *(spec `spec/walmart-apis.json`; `getMessagingActionsForOrder.1`)*

## `POST /messaging/v4/orders/{sp-apiOrderId}/messages/warranty` (`CreateWarranty`)

- **loud**, limits/-: The request sends more than one value in marketplaceIds → outcome not stated. **Do:** Send exactly one marketplace in marketplaceIds: the one the order was placed in. Also: `getMessagingActionsForOrder`, `GetAttributes`, `confirmCustomizationDetails`, `createConfirmDeliveryDetails`, `createConfirmOrderDetails`, `createConfirmServiceDetails`, `createDigitalAccessKey`, `sendInvoice`, `createLegalDisclosure`, `createUnexpectedProblem`. *(spec `spec/walmart-apis.json`; `getMessagingActionsForOrder.1`)*
