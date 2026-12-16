using System.Net.Http;
using WalmartApIs.Api;
using WalmartApIs.Core;
using WalmartApIs.Core.Configuration;
using WalmartApIs.Core.Logging;
using WalmartApIs.Core.Models;

namespace WalmartApIs;

/// <summary>
/// Use the Authorization API to obtain OAuth access tokens for Walmart Marketplace V4 APIs.
/// <para>
/// Seller applications can use the <c>client_credentials</c> grant to obtain an access token.
/// Solution Provider applications can use the <c>authorization_code</c> grant for delegated
/// access and the <c>refresh_token</c> grant when a refresh token is available.
/// </para>
/// <para>
/// <c>POST /v4/auth/token</c> supports the following grant types:
/// </para>
/// <list type="bullet">
///   <item><description><c>client_credentials</c> for seller-direct authorization.</description></item>
///   <item><description><c>authorization_code</c> for delegated Solution Provider authorization.</description></item>
///   <item><description><c>refresh_token</c> for delegated authorization using a previously issued refresh token.</description></item>
/// </list>
/// <para>
/// Public clients using the <c>authorization_code</c> grant must use Proof Key for Code
/// Exchange (PKCE) with the <c>S256</c> challenge method. Confidential clients can
/// authenticate at the token operation as described in the operation requirements.
/// </para>
/// <para>
/// Access tokens use the <c>Bearer</c> token type. Send the access token with Marketplace
/// V4 API requests as <c>Authorization: Bearer &lt;token&gt;</c>. Do not use
/// <c>WM_SEC.ACCESS_TOKEN</c> for V4 requests.
/// </para>
/// <para>
/// Treat access tokens, refresh tokens, and client secrets as sensitive values and
/// do not log them.
/// , The Catalog Items API lets you search for products in the Walmart Marketplace
/// catalog and retrieve detailed catalog item information. Search by keywords,
/// Walmart Item IDs, GTINs, UPCs, or seller SKUs, and retrieve product attributes,
/// identifiers, images, product types, and other available catalog information., Submit analytics queries and retrieve structured data from Walmart's
/// data platform. Modeled after Walmart Seller API Data Kiosk API.
/// </para>
/// <para>
/// ADR pending: GraphQL vs REST query language — see docs/adr/ once filed.
/// Until the ADR resolves, the query body is treated as an opaque string., Submit bulk data to Walmart Marketplace via asynchronous feed processing.
/// Sellers submit a feed file in a single API call; the server handles
/// document storage and initiates async processing. Poll feed status
/// with the feedId returned in the submission response., Use the Walmart Fulfillment Services (WFS) Inbound Plans API to create and manage inbound plans for shipments
/// to Walmart fulfillment centers., WFS Inbound Delivery Windows, Self-Ship Appointments &amp; Operation Status API. Walmart Seller API — Fulfillment Inbound contract.
/// Terminology: WFS = Walmart Fulfillment Services, Ship Node = fulfillment center., WFS Inbound Packing. Walmart Seller API — Fulfillment Inbound contract.
/// Terminology: WFS = Walmart Fulfillment Services, Ship Node = fulfillment center., WFS Inbound Packing &amp; Placement API. Walmart Seller API — Fulfillment Inbound contract.
/// Terminology: WFS = Walmart Fulfillment Services, Ship Node = fulfillment center., WFS Inbound Items, Compliance, Labels &amp; Prep API. Walmart Seller API — Fulfillment Inbound contract.
/// Terminology: WFS = Walmart Fulfillment Services, Ship Node = fulfillment center., WFS Inbound Shipments API. Walmart Seller API — Fulfillment Inbound contract.
/// Terminology: WFS = Walmart Fulfillment Services, Ship Node = fulfillment center., Create and manage WFS (Walmart Fulfillment Services) outbound fulfillment orders.
/// Sellers ship inventory to Walmart ship nodes; Walmart picks, packs, and ships
/// to end customers., Manage seller inventory on the Walmart Marketplace., Use the Listings Items API to create, fully update, partially update, and delete seller listings on Walmart Marketplace.
/// Retrieve individual listings by seller SKU, or search a seller's listings using supported filters and sorting options., Get information about listing restrictions on items in the Walmart Marketplace.
/// Identifies compliance blocks, category restrictions, and approval requirements., SUPERSEDED — NOT AVAILABLE.
/// the Merchant Fulfillment API is obsolete: its operations are covered by
/// the Shipping API, and both front the same upstream (Ship With Walmart).
/// <c>deprecated: true</c>. This spec is retained for reference only. New
/// seller-fulfilled shipping work goes to the Shipping API.
/// </para>
/// <para>
/// ---
/// Get eligible shipping services and purchase shipping labels for seller-fulfilled
/// orders. Modeled after Walmart Seller API Merchant Fulfillment API., Use the Orders API to retrieve and manage Walmart Marketplace orders, including order details, order lines, fulfillment
/// updates, cancellations, refunds, and delivery information., Unified Payments domain API for Walmart Marketplace sellers.
/// Consolidates financial event reporting and outbound payments (settlement,
/// reconciliation, payout execution) into a single service under the Payments
/// domain.
/// </para>
/// <para>
/// <b>Category A (7 routes):</b> Reporting — delegated to mp-payment-reporting upstream.
/// <b>Category B (9 routes):</b> Execution — delegated to GMPPayments upstream.
/// <b>Finances (4 routes):</b> Financial event reporting — delegated to GMP partnerTxnSearch
/// and commission endpoints.
/// </para>
/// <para>
/// Routes with x-walmart-pii: true contain order/seller PII and require an RDT
/// issued by the Authorization service in production., The Product Pricing API retrieves pricing and offer information for seller items, compares competitive pricing, and returns the lowest-priced offers for Walmart items. Batch operations retrieve offer information for multiple items or seller SKUs in a single request., The Product Fees API returns estimated fees for seller items based on item, pricing, and fulfillment information., Retrieve Walmart product type definitions, attribute schemas, and
/// item classification rules used when setting up seller listings., Create, cancel, and retrieve seller reports.
/// Supports scheduled and on-demand reports with async processing., Walmart Seller API contract for sales metrics., Walmart Seller API contract for messaging., Walmart Seller API contract for notifications., Walmart Seller API contract for solicitations., Retrieve information about a seller's Walmart Marketplace account
/// and marketplace participations., Shipping API for sellers to request rates, purchase shipping labels,
/// track shipments, and manage delivery exceptions across Walmart
/// Marketplace and WFS channels.
/// </para>
/// <para>
/// Surface aligned with industry SP-API Shipping v2., Shipping Management API for sellers to manage supply sources
/// (fulfillment centers / ship nodes) and shipping templates (ship methods,
/// regions, transit times and shipping charges). This service acts as a facade over
/// Aurora Fulfilment Services (AFS), applying field renaming and response
/// shaping for the WSA v4 contract., Create upload destinations (pre-signed URLs) for feed documents and
/// retrieve previously uploaded documents. Used in conjunction with the
/// Feeds service for async bulk operations.
/// </para>
/// <para>
///
/// Pre-signed URLs must not appear in logs — treat as secrets.
/// </para>
/// </summary>
public sealed class WalmartApIsClient
{
    private readonly RawClient _rawClient;
    private readonly Server _server;
    private readonly AuthSchemes _auth;

    public WalmartApIsClient(HttpClient httpClient, WalmartApIsClientOptions options)
    {
        _server = new Server(options.Environment, options.Server);
        var queryParameterFactory = new QueryParameterFactory([]);
        var templateParamsFactory = new TemplateParamsFactory([]);
        var urlFactory = new UriFactory(queryParameterFactory, templateParamsFactory);
        var headersFactory = new HeadersFactory([
            new HeaderParam("User-Agent", "WalmartApIsClient/v4 CSharp"),
            new HeaderParam("X-APIMatic-Lang", "CSharp"),
            new HeaderParam("X-APIMatic-Package-Version", "v4"),
            new HeaderParam("X-APIMatic-Gen-Version", "4.0.0"),
            new HeaderParam("X-APIMatic-OS", RuntimeEnvironment.Os),
            new HeaderParam("X-APIMatic-Runtime", RuntimeEnvironment.Runtime),
        ]);
        var retryPolicy = new RetryPolicy(options.Retry, options.TimeProvider);
        var sendTimeout = SendTimeout.Create(options.Timeout, options.TimeProvider);
        var httpLogger = new HttpLogger(
            options.Logging.WithEnvironmentDefaults("WALMART_AP_IS_LOG"),
            "WalmartApIsClient",
            options.TimeProvider);
        var responseContexts = new ResponseContextFactory(options.TimeProvider, options.StreamReadTimeout);
        _rawClient =
            new RawClient(
                httpClient,
                urlFactory,
                headersFactory,
                retryPolicy,
                sendTimeout,
                httpLogger,
                options.Hooks,
                responseContexts);
        _auth = new AuthSchemes(options, _server, _rawClient, urlFactory);
    }

    /// <summary>
    /// Obtain OAuth access tokens for seller-direct and delegated authorization.
    /// </summary>
    public Authorization Authorization => field ??= new Authorization(_rawClient, _server, _auth);

    public Catalog Catalog => field ??= new Catalog(_rawClient, _server, _auth);

    public DataKiosk DataKiosk => field ??= new DataKiosk(_rawClient, _server, _auth);

    /// <summary>
    /// Dispute eligibility for payment issues.
    /// </summary>
    public Disputes Disputes => field ??= new Disputes(_rawClient, _server, _auth);

    public Feeds Feeds => field ??= new Feeds(_rawClient, _server, _auth);

    /// <summary>
    /// Final payout case management.
    /// </summary>
    public FinalPayout FinalPayout => field ??= new FinalPayout(_rawClient, _server, _auth);

    /// <summary>
    /// Financial event groups, financial events, and order-level financial events (consolidated from Pod 5).
    /// </summary>
    public Finances Finances => field ??= new Finances(_rawClient, _server, _auth);

    public FulfillmentOutbound FulfillmentOutbound => field ??= new FulfillmentOutbound(_rawClient, _server, _auth);

    public Inventory Inventory => field ??= new Inventory(_rawClient, _server, _auth);

    public ListingsItems ListingsItems => field ??= new ListingsItems(_rawClient, _server, _auth);

    public ListingsRestrictions ListingsRestrictions => field ??= new ListingsRestrictions(_rawClient, _server, _auth);

    public MerchantFulfillment MerchantFulfillment => field ??= new MerchantFulfillment(_rawClient, _server, _auth);

    public Orders Orders => field ??= new Orders(_rawClient, _server, _auth);

    /// <summary>
    /// Payout status, eligibility, and initiation.
    /// </summary>
    public Payouts Payouts => field ??= new Payouts(_rawClient, _server, _auth);

    public ProductTypeDefinitions ProductTypeDefinitions =>
        field ??= new ProductTypeDefinitions(_rawClient, _server, _auth);

    /// <summary>
    /// Reconciliation report availability and download.
    /// </summary>
    public Reconciliation Reconciliation => field ??= new Reconciliation(_rawClient, _server, _auth);

    public ReportSchedules ReportSchedules => field ??= new ReportSchedules(_rawClient, _server, _auth);

    /// <summary>
    /// Settlement summary report download (new and legacy formats).
    /// </summary>
    public Reports Reports => field ??= new Reports(_rawClient, _server, _auth);

    /// <summary>
    /// Seller account and marketplace participation information
    /// </summary>
    public Sellers Sellers => field ??= new Sellers(_rawClient, _server, _auth);

    /// <summary>
    /// Settlement periods and detailed transaction records.
    /// </summary>
    public Settlement Settlement => field ??= new Settlement(_rawClient, _server, _auth);

    /// <summary>
    /// Operations on seller shipping templates.
    /// </summary>
    public ShippingTemplateApi ShippingTemplateApi => field ??= new ShippingTemplateApi(_rawClient, _server, _auth);

    /// <summary>
    /// CRUD operations for seller supply sources (fulfillment centers).
    /// </summary>
    public SupplySourceApi SupplySourceApi => field ??= new SupplySourceApi(_rawClient, _server, _auth);

    public Uploads Uploads => field ??= new Uploads(_rawClient, _server, _auth);

    public WfsInventory WfsInventory => field ??= new WfsInventory(_rawClient, _server, _auth);

    public Messaging Messaging => field ??= new Messaging(_rawClient, _server, _auth);

    public Notifications Notifications => field ??= new Notifications(_rawClient, _server, _auth);

    /// <summary>
    /// Estimate Walmart Marketplace fees for seller items.
    /// </summary>
    public ProductFees ProductFees => field ??= new ProductFees(_rawClient, _server, _auth);

    /// <summary>
    /// Retrieve seller pricing, offer, and competitive pricing information.
    /// </summary>
    public ProductPricing ProductPricing => field ??= new ProductPricing(_rawClient, _server, _auth);

    public Sales Sales => field ??= new Sales(_rawClient, _server, _auth);

    /// <summary>
    /// Rate quotes, label purchase, tracking, and delivery for seller shipments.
    /// </summary>
    public Shipping Shipping => field ??= new Shipping(_rawClient, _server, _auth);

    public Solicitations Solicitations => field ??= new Solicitations(_rawClient, _server, _auth);

    public WfsInbound WfsInbound => field ??= new WfsInbound(_rawClient, _server, _auth);
}
