import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Authorization } from "./resources/authorization.js";
import { Catalog } from "./resources/catalog.js";
import { DataKiosk } from "./resources/data-kiosk.js";
import { Disputes } from "./resources/disputes.js";
import { Feeds } from "./resources/feeds.js";
import { FinalPayout } from "./resources/final-payout.js";
import { Finances } from "./resources/finances.js";
import { FulfillmentOutbound } from "./resources/fulfillment-outbound.js";
import { Inventory } from "./resources/inventory.js";
import { ListingsItems } from "./resources/listings-items.js";
import { ListingsRestrictions } from "./resources/listings-restrictions.js";
import { MerchantFulfillment } from "./resources/merchant-fulfillment.js";
import { Messaging } from "./resources/messaging.js";
import { Notifications } from "./resources/notifications.js";
import { Orders } from "./resources/orders.js";
import { Payouts } from "./resources/payouts.js";
import { ProductFees } from "./resources/product-fees.js";
import { ProductPricing } from "./resources/product-pricing.js";
import { ProductTypeDefinitions } from "./resources/product-type-definitions.js";
import { Reconciliation } from "./resources/reconciliation.js";
import { ReportSchedules } from "./resources/report-schedules.js";
import { Reports } from "./resources/reports.js";
import { Sales } from "./resources/sales.js";
import { Sellers } from "./resources/sellers.js";
import { Settlement } from "./resources/settlement.js";
import { ShippingTemplateApi } from "./resources/shipping-template-api.js";
import { Shipping } from "./resources/shipping.js";
import { Solicitations } from "./resources/solicitations.js";
import { SupplySourceApi } from "./resources/supply-source-api.js";
import { Uploads } from "./resources/uploads.js";
import { WfsInbound } from "./resources/wfs-inbound.js";
import { WfsInventory } from "./resources/wfs-inventory.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Use the Authorization API to obtain OAuth access tokens for Walmart Marketplace V4 APIs.
 *
 * Seller applications can use the `client_credentials` grant to obtain an access token. Solution
 * Provider applications can use the `authorization_code` grant for delegated access and the
 * `refresh_token` grant when a refresh token is available.
 *
 * `POST /v4/auth/token` supports the following grant types:
 *
 * - `client_credentials` for seller-direct authorization.
 * - `authorization_code` for delegated Solution Provider authorization.
 * - `refresh_token` for delegated authorization using a previously issued refresh token.
 *
 * Public clients using the `authorization_code` grant must use Proof Key for Code Exchange (PKCE)
 * with the `S256` challenge method. Confidential clients can authenticate at the token operation as
 * described in the operation requirements.
 *
 * Access tokens use the `Bearer` token type. Send the access token with Marketplace V4 API requests
 * as `Authorization: Bearer <token>`. Do not use `WM_SEC.ACCESS_TOKEN` for V4 requests.
 *
 * Treat access tokens, refresh tokens, and client secrets as sensitive values and do not log them.
 * , The Catalog Items API lets you search for products in the Walmart Marketplace catalog and
 * retrieve detailed catalog item information. Search by keywords, Walmart Item IDs, GTINs, UPCs, or
 * seller SKUs, and retrieve product attributes, identifiers, images, product types, and other
 * available catalog information., Submit analytics queries and retrieve structured data from
 * Walmart's data platform. Modeled after Walmart Seller API Data Kiosk API.
 *
 * ADR pending: GraphQL vs REST query language — see docs/adr/ once filed. Until the ADR resolves,
 * the query body is treated as an opaque string., Submit bulk data to Walmart Marketplace via
 * asynchronous feed processing. Sellers submit a feed file in a single API call; the server handles
 * document storage and initiates async processing. Poll feed status with the feedId returned in the
 * submission response., Use the Walmart Fulfillment Services (WFS) Inbound Plans API to create and
 * manage inbound plans for shipments to Walmart fulfillment centers., WFS Inbound Delivery Windows,
 * Self-Ship Appointments & Operation Status API. Walmart Seller API — Fulfillment Inbound contract.
 * Terminology: WFS = Walmart Fulfillment Services, Ship Node = fulfillment center., WFS Inbound
 * Packing. Walmart Seller API — Fulfillment Inbound contract. Terminology: WFS = Walmart
 * Fulfillment Services, Ship Node = fulfillment center., WFS Inbound Packing & Placement API.
 * Walmart Seller API — Fulfillment Inbound contract. Terminology: WFS = Walmart Fulfillment
 * Services, Ship Node = fulfillment center., WFS Inbound Items, Compliance, Labels & Prep API.
 * Walmart Seller API — Fulfillment Inbound contract. Terminology: WFS = Walmart Fulfillment
 * Services, Ship Node = fulfillment center., WFS Inbound Shipments API. Walmart Seller API —
 * Fulfillment Inbound contract. Terminology: WFS = Walmart Fulfillment Services, Ship Node =
 * fulfillment center., Create and manage WFS (Walmart Fulfillment Services) outbound fulfillment
 * orders. Sellers ship inventory to Walmart ship nodes; Walmart picks, packs, and ships to end
 * customers., Manage seller inventory on the Walmart Marketplace., Use the Listings Items API to
 * create, fully update, partially update, and delete seller listings on Walmart Marketplace.
 * Retrieve individual listings by seller SKU, or search a seller's listings using supported filters
 * and sorting options., Get information about listing restrictions on items in the Walmart
 * Marketplace. Identifies compliance blocks, category restrictions, and approval requirements.,
 * SUPERSEDED — NOT AVAILABLE. the Merchant Fulfillment API is obsolete: its operations are covered
 * by the Shipping API, and both front the same upstream (Ship With Walmart). `deprecated: true`.
 * This spec is retained for reference only. New seller-fulfilled shipping work goes to the Shipping
 * API.
 *
 * --- Get eligible shipping services and purchase shipping labels for seller-fulfilled orders.
 * Modeled after Walmart Seller API Merchant Fulfillment API., Use the Orders API to retrieve and
 * manage Walmart Marketplace orders, including order details, order lines, fulfillment updates,
 * cancellations, refunds, and delivery information., Unified Payments domain API for Walmart
 * Marketplace sellers. Consolidates financial event reporting and outbound payments (settlement,
 * reconciliation, payout execution) into a single service under the Payments domain.
 *
 * **Category A (7 routes):** Reporting — delegated to mp-payment-reporting upstream. **Category B
 * (9 routes):** Execution — delegated to GMPPayments upstream. **Finances (4 routes):** Financial
 * event reporting — delegated to GMP partnerTxnSearch and commission endpoints.
 *
 * Routes with x-walmart-pii: true contain order/seller PII and require an RDT issued by the
 * Authorization service in production., The Product Pricing API retrieves pricing and offer
 * information for seller items, compares competitive pricing, and returns the lowest-priced offers
 * for Walmart items. Batch operations retrieve offer information for multiple items or seller SKUs
 * in a single request., The Product Fees API returns estimated fees for seller items based on item,
 * pricing, and fulfillment information., Retrieve Walmart product type definitions, attribute
 * schemas, and item classification rules used when setting up seller listings., Create, cancel, and
 * retrieve seller reports. Supports scheduled and on-demand reports with async processing., Walmart
 * Seller API contract for sales metrics., Walmart Seller API contract for messaging., Walmart
 * Seller API contract for notifications., Walmart Seller API contract for solicitations., Retrieve
 * information about a seller's Walmart Marketplace account and marketplace participations.,
 * Shipping API for sellers to request rates, purchase shipping labels, track shipments, and manage
 * delivery exceptions across Walmart Marketplace and WFS channels.
 *
 * Surface aligned with industry SP-API Shipping v2., Shipping Management API for sellers to manage
 * supply sources (fulfillment centers / ship nodes) and shipping templates (ship methods, regions,
 * transit times and shipping charges). This service acts as a facade over Aurora Fulfilment
 * Services (AFS), applying field renaming and response shaping for the WSA v4 contract., Create
 * upload destinations (pre-signed URLs) for feed documents and retrieve previously uploaded
 * documents. Used in conjunction with the Feeds service for async bulk operations.
 *
 *
 * Pre-signed URLs must not appear in logs — treat as secrets.
 */
export class WalmartApIsClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #authorization?: Authorization;
  #catalog?: Catalog;
  #dataKiosk?: DataKiosk;
  #feeds?: Feeds;
  #wfsInbound?: WfsInbound;
  #fulfillmentOutbound?: FulfillmentOutbound;
  #inventory?: Inventory;
  #wfsInventory?: WfsInventory;
  #listingsItems?: ListingsItems;
  #listingsRestrictions?: ListingsRestrictions;
  #merchantFulfillment?: MerchantFulfillment;
  #orders?: Orders;
  #settlement?: Settlement;
  #reconciliation?: Reconciliation;
  #reports?: Reports;
  #payouts?: Payouts;
  #disputes?: Disputes;
  #finalPayout?: FinalPayout;
  #finances?: Finances;
  #productPricing?: ProductPricing;
  #productFees?: ProductFees;
  #productTypeDefinitions?: ProductTypeDefinitions;
  #reportSchedules?: ReportSchedules;
  #sales?: Sales;
  #messaging?: Messaging;
  #notifications?: Notifications;
  #solicitations?: Solicitations;
  #sellers?: Sellers;
  #shipping?: Shipping;
  #supplySourceApi?: SupplySourceApi;
  #shippingTemplateApi?: ShippingTemplateApi;
  #uploads?: Uploads;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "WALMART_AP_IS_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "WalmartApIsClient/4.0.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options, this.#servers, this.#rawClient);
  }

  /**
   * Obtain OAuth access tokens for seller-direct and delegated authorization.
   */
  get authorization(): Authorization {
    return (this.#authorization ??= new Authorization(this.#rawClient, this.#servers, this.#auth));
  }

  get catalog(): Catalog {
    return (this.#catalog ??= new Catalog(this.#rawClient, this.#servers, this.#auth));
  }

  get dataKiosk(): DataKiosk {
    return (this.#dataKiosk ??= new DataKiosk(this.#rawClient, this.#servers, this.#auth));
  }

  get feeds(): Feeds {
    return (this.#feeds ??= new Feeds(this.#rawClient, this.#servers, this.#auth));
  }

  get wfsInbound(): WfsInbound {
    return (this.#wfsInbound ??= new WfsInbound(this.#rawClient, this.#servers, this.#auth));
  }

  get fulfillmentOutbound(): FulfillmentOutbound {
    return (this.#fulfillmentOutbound ??= new FulfillmentOutbound(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get inventory(): Inventory {
    return (this.#inventory ??= new Inventory(this.#rawClient, this.#servers, this.#auth));
  }

  get wfsInventory(): WfsInventory {
    return (this.#wfsInventory ??= new WfsInventory(this.#rawClient, this.#servers, this.#auth));
  }

  get listingsItems(): ListingsItems {
    return (this.#listingsItems ??= new ListingsItems(this.#rawClient, this.#servers, this.#auth));
  }

  get listingsRestrictions(): ListingsRestrictions {
    return (this.#listingsRestrictions ??= new ListingsRestrictions(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get merchantFulfillment(): MerchantFulfillment {
    return (this.#merchantFulfillment ??= new MerchantFulfillment(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get orders(): Orders {
    return (this.#orders ??= new Orders(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Settlement periods and detailed transaction records.
   */
  get settlement(): Settlement {
    return (this.#settlement ??= new Settlement(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Reconciliation report availability and download.
   */
  get reconciliation(): Reconciliation {
    return (this.#reconciliation ??= new Reconciliation(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Settlement summary report download (new and legacy formats).
   */
  get reports(): Reports {
    return (this.#reports ??= new Reports(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Payout status, eligibility, and initiation.
   */
  get payouts(): Payouts {
    return (this.#payouts ??= new Payouts(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Dispute eligibility for payment issues.
   */
  get disputes(): Disputes {
    return (this.#disputes ??= new Disputes(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Final payout case management.
   */
  get finalPayout(): FinalPayout {
    return (this.#finalPayout ??= new FinalPayout(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Financial event groups, financial events, and order-level financial events (consolidated from
   * Pod 5).
   */
  get finances(): Finances {
    return (this.#finances ??= new Finances(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Retrieve seller pricing, offer, and competitive pricing information.
   */
  get productPricing(): ProductPricing {
    return (this.#productPricing ??= new ProductPricing(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Estimate Walmart Marketplace fees for seller items.
   */
  get productFees(): ProductFees {
    return (this.#productFees ??= new ProductFees(this.#rawClient, this.#servers, this.#auth));
  }

  get productTypeDefinitions(): ProductTypeDefinitions {
    return (this.#productTypeDefinitions ??= new ProductTypeDefinitions(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get reportSchedules(): ReportSchedules {
    return (this.#reportSchedules ??= new ReportSchedules(this.#rawClient, this.#servers, this.#auth));
  }

  get sales(): Sales {
    return (this.#sales ??= new Sales(this.#rawClient, this.#servers, this.#auth));
  }

  get messaging(): Messaging {
    return (this.#messaging ??= new Messaging(this.#rawClient, this.#servers, this.#auth));
  }

  get notifications(): Notifications {
    return (this.#notifications ??= new Notifications(this.#rawClient, this.#servers, this.#auth));
  }

  get solicitations(): Solicitations {
    return (this.#solicitations ??= new Solicitations(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Seller account and marketplace participation information
   */
  get sellers(): Sellers {
    return (this.#sellers ??= new Sellers(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Rate quotes, label purchase, tracking, and delivery for seller shipments.
   */
  get shipping(): Shipping {
    return (this.#shipping ??= new Shipping(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * CRUD operations for seller supply sources (fulfillment centers).
   */
  get supplySourceApi(): SupplySourceApi {
    return (this.#supplySourceApi ??= new SupplySourceApi(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Operations on seller shipping templates.
   */
  get shippingTemplateApi(): ShippingTemplateApi {
    return (this.#shippingTemplateApi ??= new ShippingTemplateApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get uploads(): Uploads {
    return (this.#uploads ??= new Uploads(this.#rawClient, this.#servers, this.#auth));
  }
}
