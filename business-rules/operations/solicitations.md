# solicitations

## `GET /solicitations/v4/orders/{sp-apiOrderId}` (`getSolicitationActionsForOrder`)

- **loud**, limits/-: The request sends more than one value in marketplaceIds → outcome not stated. **Do:** Send exactly one marketplace in marketplaceIds: the one the order was placed in. Also: `createProductReviewAndSellerFeedbackSolicitation`. *(spec `spec/walmart-apis.json`; `getSolicitationActionsForOrder.1`)*

## `POST /solicitations/v4/orders/{sp-apiOrderId}/solicitations/productReviewAndSellerFeedback` (`createProductReviewAndSellerFeedbackSolicitation`)

- **loud**, limits/-: The request sends more than one value in marketplaceIds → outcome not stated. **Do:** Send exactly one marketplace in marketplaceIds: the one the order was placed in. Also: `getSolicitationActionsForOrder`. *(spec `spec/walmart-apis.json`; `getSolicitationActionsForOrder.1`)*
