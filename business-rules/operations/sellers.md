# Sellers

## `GET /v4/sellers/marketplace-participations` (`getMarketplaceParticipations`)

- **loud**, state/errors: The authenticated seller is not found → 404 "Seller not found". **Do:** Treat 404 from the Sellers API as a missing seller account for the token, not as an empty result. Also: `getAccount`. *(spec `spec/walmart-apis.json`; `getMarketplaceParticipations.1`)*

## `GET /v4/sellers/account` (`getAccount`)

- **loud**, state/errors: The authenticated seller is not found → 404 "Seller not found". **Do:** Treat 404 from the Sellers API as a missing seller account for the token, not as an empty result. Also: `getMarketplaceParticipations`. *(spec `spec/walmart-apis.json`; `getMarketplaceParticipations.1`)*
