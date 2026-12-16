import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  acknowledgeOrderRequestSchema,
  type AcknowledgeOrderRequest,
} from "../models/acknowledge-order-request.js";
import {
  acknowledgeOrderResponseSchema,
  type AcknowledgeOrderResponse,
} from "../models/acknowledge-order-response.js";
import {
  cancelOrderLinesRequestSchema,
  type CancelOrderLinesRequest,
} from "../models/cancel-order-lines-request.js";
import {
  cancelOrderLinesResponseSchema,
  type CancelOrderLinesResponse,
} from "../models/cancel-order-lines-response.js";
import {
  deliverOrderLinesRequestInternalSchema,
  type DeliverOrderLinesRequest,
} from "../models/deliver-order-lines-request.js";
import {
  deliverOrderLinesResponseSchema,
  type DeliverOrderLinesResponse,
} from "../models/deliver-order-lines-response.js";
import { errorListInternalSchema, type ErrorList } from "../models/error-list.js";
import {
  fulfillmentTypeGetOrdersSchema,
  type FulfillmentTypeGetOrders,
} from "../models/fulfillment-type-get-orders.js";
import {
  getOrderAddressResponseSchema,
  type GetOrderAddressResponse,
} from "../models/get-order-address-response.js";
import {
  getOrderBuyerInfoResponseInternalSchema,
  type GetOrderBuyerInfoResponse,
} from "../models/get-order-buyer-info-response.js";
import {
  getOrderItemsResponseSchema,
  type GetOrderItemsResponse,
} from "../models/get-order-items-response.js";
import {
  getOrderRegulatedInfoResponseInternalSchema,
  type GetOrderRegulatedInfoResponse,
} from "../models/get-order-regulated-info-response.js";
import { getOrderResponseSchema, type GetOrderResponse } from "../models/get-order-response.js";
import { getOrdersResponseSchema, type GetOrdersResponse } from "../models/get-orders-response.js";
import {
  multiPackageShipRequestInternalSchema,
  type MultiPackageShipRequest,
} from "../models/multi-package-ship-request.js";
import {
  multiPackageShipResponseSchema,
  type MultiPackageShipResponse,
} from "../models/multi-package-ship-response.js";
import { orderStatusGetOrdersSchema, type OrderStatusGetOrders } from "../models/order-status-get-orders.js";
import {
  refundOrderLinesRequestInternalSchema,
  type RefundOrderLinesRequest,
} from "../models/refund-order-lines-request.js";
import {
  refundOrderLinesResponseSchema,
  type RefundOrderLinesResponse,
} from "../models/refund-order-lines-response.js";
import {
  shipOrderLinesRequestSchema,
  type ShipOrderLinesRequest,
} from "../models/ship-order-lines-request.js";
import {
  shipOrderLinesResponseSchema,
  type ShipOrderLinesResponse,
} from "../models/ship-order-lines-response.js";
import {
  updateShipmentStatusRequestInternalSchema,
  type UpdateShipmentStatusRequest,
} from "../models/update-shipment-status-request.js";
import {
  updateShipmentStatusResponseSchema,
  type UpdateShipmentStatusResponse,
} from "../models/update-shipment-status-response.js";
import {
  updateVerificationStatusRequestSchema,
  type UpdateVerificationStatusRequest,
} from "../models/update-verification-status-request.js";
import {
  updateVerificationStatusResponseSchema,
  type UpdateVerificationStatusResponse,
} from "../models/update-verification-status-response.js";
import type { Servers } from "../servers.js";

export class Orders {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Acknowledge receipt of an order
   *
   * @remarks
   * Acknowledges receipt of the specified order lines in a Walmart Marketplace order. Returns the
   * purchase order ID and the timestamp when the acknowledgment was recorded.
   *
   * @returns Success
   *
   * @throws {@link Orders.AcknowledgeOrderError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  acknowledgeOrder(
    request: Orders.AcknowledgeOrderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<AcknowledgeOrderResponse, Orders.AcknowledgeOrderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/orders/{purchase-order-id}/acknowledge"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "purchase-order-id", value: request.purchaseOrderId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: acknowledgeOrderRequestSchema },
      },
      {
        success: { kind: "json", schema: acknowledgeOrderResponseSchema },
        errorFactory: Orders.AcknowledgeOrderError,
      },
      options,
    );
  }

  /**
   * Cancel order lines
   *
   * @remarks
   * Cancels the specified order lines in a Walmart Marketplace order and records the cancellation
   * reason for each line. You can specify the quantity to cancel for each order line. Returns the
   * purchase order ID and the cancellation timestamp.
   *
   * @returns Success
   *
   * @throws {@link Orders.CancelOrderLinesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelOrderLines(
    request: Orders.CancelOrderLinesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<CancelOrderLinesResponse, Orders.CancelOrderLinesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/orders/{purchase-order-id}/cancel"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "purchase-order-id", value: request.purchaseOrderId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: cancelOrderLinesRequestSchema },
      },
      {
        success: { kind: "json", schema: cancelOrderLinesResponseSchema },
        errorFactory: Orders.CancelOrderLinesError,
      },
      options,
    );
  }

  /**
   * Mark order lines as delivered
   *
   * @remarks
   * Records delivery of the specified order lines. For each line, you can provide the delivered
   * quantity, tracking number, package number, and delivery timestamp. Recording delivery begins
   * the associated invoicing and return windows.
   *
   * @returns Success
   *
   * @throws {@link Orders.DeliverOrderLinesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deliverOrderLines(
    request: Orders.DeliverOrderLinesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<DeliverOrderLinesResponse, Orders.DeliverOrderLinesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/orders/{purchase-order-id}/deliver"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "purchase-order-id", value: request.purchaseOrderId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: deliverOrderLinesRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: deliverOrderLinesResponseSchema },
        errorFactory: Orders.DeliverOrderLinesError,
      },
      options,
    );
  }

  /**
   * Get an order
   *
   * @remarks
   * Retrieves a Walmart Marketplace order, including order status, fulfillment information, and
   * order line details.
   *
   * @returns Success
   *
   * @throws {@link Orders.GetOrderError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOrder(
    request: Orders.GetOrderRequest,
    options?: RequestOptions,
  ): ApiPromise<GetOrderResponse, Orders.GetOrderError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/orders/{purchase-order-id}"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "purchase-order-id", value: request.purchaseOrderId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getOrderResponseSchema },
        errorFactory: Orders.GetOrderError,
      },
      options,
    );
  }

  /**
   * Get an order shipping address
   *
   * @remarks
   * Retrieves the shipping address associated with a Walmart Marketplace order, including the
   * recipient's name and postal address.
   *
   * @returns Success
   *
   * @throws {@link Orders.GetOrderAddressError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOrderAddress(
    request: Orders.GetOrderAddressRequest,
    options?: RequestOptions,
  ): ApiPromise<GetOrderAddressResponse, Orders.GetOrderAddressError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/orders/{purchase-order-id}/address"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "purchase-order-id", value: request.purchaseOrderId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getOrderAddressResponseSchema },
        errorFactory: Orders.GetOrderAddressError,
      },
      options,
    );
  }

  /**
   * Get order buyer information
   *
   * @remarks
   * Retrieves buyer contact information for a Walmart Marketplace order, including the buyer's
   * name, email address, and a masked phone number showing only the last four digits.
   *
   * @returns Success
   *
   * @throws {@link Orders.GetOrderBuyerInfoError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOrderBuyerInfo(
    request: Orders.GetOrderBuyerInfoRequest,
    options?: RequestOptions,
  ): ApiPromise<GetOrderBuyerInfoResponse, Orders.GetOrderBuyerInfoError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/orders/{purchase-order-id}/buyer-info"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "purchase-order-id", value: request.purchaseOrderId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getOrderBuyerInfoResponseInternalSchema },
        errorFactory: Orders.GetOrderBuyerInfoError,
      },
      options,
    );
  }

  /**
   * Get order items
   *
   * @remarks
   * Retrieves the order lines for a Walmart Marketplace order, including item identifiers,
   * quantities, prices, order line statuses, and fulfillment information.
   *
   * @returns Success
   *
   * @throws {@link Orders.GetOrderItemsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOrderItems(
    request: Orders.GetOrderItemsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetOrderItemsResponse, Orders.GetOrderItemsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/orders/{purchase-order-id}/items"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "purchase-order-id", value: request.purchaseOrderId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getOrderItemsResponseSchema },
        errorFactory: Orders.GetOrderItemsError,
      },
      options,
    );
  }

  /**
   * Get regulated information for an order
   *
   * @remarks
   * Retrieves regulated-item verification information for a Walmart Marketplace order, including
   * applicable age and identity verification requirements.
   *
   * @returns Success
   *
   * @throws {@link Orders.GetOrderRegulatedInfoError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOrderRegulatedInfo(
    request: Orders.GetOrderRegulatedInfoRequest,
    options?: RequestOptions,
  ): ApiPromise<GetOrderRegulatedInfoResponse, Orders.GetOrderRegulatedInfoError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/orders/{purchase-order-id}/regulated-info"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "purchase-order-id", value: request.purchaseOrderId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getOrderRegulatedInfoResponseInternalSchema },
        errorFactory: Orders.GetOrderRegulatedInfoError,
      },
      options,
    );
  }

  /**
   * Get orders
   *
   * @remarks
   * Retrieves Walmart Marketplace orders, including order status, fulfillment information, and
   * order line details. You can filter results by a single order status and use pagination to
   * retrieve additional orders. Use `pageSize` to control the number of orders returned per page
   * and `nextToken` to retrieve subsequent pages.
   *
   * ## Current limitations (roadmap)
   * ## The underlying the Orders service backend does not yet support
   * ## every filter declared below. Calls using any of the following will
   * ## return `400 Bad Request` with `code=FILTER_NOT_SUPPORTED` and a
   * ## human-readable `message` explaining the specific rejection. Phase
   * ## 2 will lift these one-by-one as the underlying service adds capability.
   *
   * @returns Success
   *
   * @throws {@link Orders.GetOrdersError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOrders(
    request: Orders.GetOrdersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetOrdersResponse, Orders.GetOrdersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/orders"),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [
          { name: "createdAfter", value: request.createdAfter, schema: s.optional(s.dateTime()) },
          { name: "createdBefore", value: request.createdBefore, schema: s.optional(s.dateTime()) },
          { name: "lastUpdatedAfter", value: request.lastUpdatedAfter, schema: s.optional(s.dateTime()) },
          {
            name: "orderStatuses",
            value: request.orderStatuses,
            schema: s.optional(s.array(s.lazy(() => orderStatusGetOrdersSchema))),
            style: "csv",
          },
          {
            name: "fulfillmentTypes",
            value: request.fulfillmentTypes,
            schema: s.optional(s.array(s.lazy(() => fulfillmentTypeGetOrdersSchema))),
            style: "csv",
          },
          { name: "pageSize", value: request.pageSize, schema: s.defaulted(s.int(), 100) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getOrdersResponseSchema },
        errorFactory: Orders.GetOrdersError,
      },
      options,
    );
  }

  /**
   * Issue refunds for order lines
   *
   * @remarks
   * Issues a seller-initiated refund for one or more order lines. Provide `refundAmount` and
   * `refundType` for each line, and optionally include `reason`.
   *
   * @returns Success
   *
   * @throws {@link Orders.RefundOrderLinesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  refundOrderLines(
    request: Orders.RefundOrderLinesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<RefundOrderLinesResponse, Orders.RefundOrderLinesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/orders/{purchase-order-id}/refund"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "purchase-order-id", value: request.purchaseOrderId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: refundOrderLinesRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: refundOrderLinesResponseSchema },
        errorFactory: Orders.RefundOrderLinesError,
      },
      options,
    );
  }

  /**
   * Ship order lines
   *
   * @remarks
   * Confirms shipment of the specified order lines in a Walmart Marketplace order, including
   * carrier, tracking number, and shipment date. Returns the purchase order ID and the timestamp
   * when the shipment was recorded.
   *
   * @returns Success
   *
   * @throws {@link Orders.ShipOrderLinesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  shipOrderLines(
    request: Orders.ShipOrderLinesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<ShipOrderLinesResponse, Orders.ShipOrderLinesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/orders/{purchase-order-id}/shipping"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "purchase-order-id", value: request.purchaseOrderId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: shipOrderLinesRequestSchema },
      },
      {
        success: { kind: "json", schema: shipOrderLinesResponseSchema },
        errorFactory: Orders.ShipOrderLinesError,
      },
      options,
    );
  }

  /**
   * Ship an order in multiple packages
   *
   * @remarks
   * Confirms shipment of a Walmart Marketplace order across multiple packages and returns the
   * shipment confirmation, including the number of packages accepted.
   *
   * @returns Success
   *
   * @throws {@link Orders.ShipOrderMultiPackageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  shipOrderMultiPackage(
    request: Orders.ShipOrderMultiPackageRequest,
    options?: RequestOptions,
  ): ApiPromise<MultiPackageShipResponse, Orders.ShipOrderMultiPackageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/orders/{purchase-order-id}/multi-package-shipping",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "purchase-order-id", value: request.purchaseOrderId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: multiPackageShipRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: multiPackageShipResponseSchema },
        errorFactory: Orders.ShipOrderMultiPackageError,
      },
      options,
    );
  }

  /**
   * Update shipment status
   *
   * @remarks
   * Updates the shipment status of specified order lines in a Walmart Marketplace order, including
   * pickup and in-transit milestones. Use the delivery operation to record completed deliveries.
   *
   * @returns Success
   *
   * @throws {@link Orders.UpdateShipmentStatusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateShipmentStatus(
    request: Orders.UpdateShipmentStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<UpdateShipmentStatusResponse, Orders.UpdateShipmentStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/orders/{purchase-order-id}/shipment-status"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "purchase-order-id", value: request.purchaseOrderId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateShipmentStatusRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: updateShipmentStatusResponseSchema },
        errorFactory: Orders.UpdateShipmentStatusError,
      },
      options,
    );
  }

  /**
   * Update order verification status
   *
   * @remarks
   * Records the outcome of buyer identity or age verification at delivery for a regulated Walmart
   * Marketplace order. The verification status indicates whether the buyer's identity was
   * successfully verified or rejected.
   *
   * @returns Success
   *
   * @throws {@link Orders.UpdateVerificationStatusError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateVerificationStatus(
    request: Orders.UpdateVerificationStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<UpdateVerificationStatusResponse, Orders.UpdateVerificationStatusError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/orders/{purchase-order-id}/regulated-info"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "purchase-order-id", value: request.purchaseOrderId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateVerificationStatusRequestSchema },
      },
      {
        success: { kind: "json", schema: updateVerificationStatusResponseSchema },
        errorFactory: Orders.UpdateVerificationStatusError,
      },
      options,
    );
  }
}

export namespace Orders {
  export type AcknowledgeOrderRequestParams = {
    /** Purchase order identifier assigned by Walmart. */
    purchaseOrderId: string;
    body: AcknowledgeOrderRequest;
  };

  export class AcknowledgeOrderError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<AcknowledgeOrderError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type CancelOrderLinesRequestParams = {
    /** Purchase order identifier assigned by Walmart. */
    purchaseOrderId: string;
    body: CancelOrderLinesRequest;
  };

  export class CancelOrderLinesError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Declared<"errorList6", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelOrderLinesError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 503, kind: "errorList6", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type DeliverOrderLinesRequestParams = {
    /** Purchase order identifier assigned by Walmart. */
    purchaseOrderId: string;
    body: DeliverOrderLinesRequest;
  };

  export class DeliverOrderLinesError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Declared<"errorList6", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeliverOrderLinesError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 503, kind: "errorList6", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type GetOrderRequest = {
    /** Purchase order identifier assigned by Walmart. */
    purchaseOrderId: string;
  };

  export class GetOrderError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOrderError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type GetOrderAddressRequest = {
    /** Purchase order identifier assigned by Walmart. */
    purchaseOrderId: string;
  };

  export class GetOrderAddressError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Declared<"errorList6", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOrderAddressError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 503, kind: "errorList6", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type GetOrderBuyerInfoRequest = {
    /** Purchase order identifier assigned by Walmart. */
    purchaseOrderId: string;
  };

  export class GetOrderBuyerInfoError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Declared<"errorList6", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOrderBuyerInfoError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 503, kind: "errorList6", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type GetOrderItemsRequest = {
    /** Purchase order identifier assigned by Walmart. */
    purchaseOrderId: string;
  };

  export class GetOrderItemsError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Declared<"errorList6", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOrderItemsError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 503, kind: "errorList6", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type GetOrderRegulatedInfoRequest = {
    /** Purchase order identifier assigned by Walmart. */
    purchaseOrderId: string;
  };

  export class GetOrderRegulatedInfoError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOrderRegulatedInfoError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type GetOrdersRequest = {
    /**
     * Filters orders created after the specified date and time (ISO 8601). This parameter is not
     * currently supported. If provided, the API returns `400` with `FILTER_NOT_SUPPORTED`.
     */
    createdAfter?: Date;
    /**
     * Filters orders created before the specified date and time (ISO 8601). This parameter is not
     * currently supported. If provided, the API returns `400` with `FILTER_NOT_SUPPORTED`.
     */
    createdBefore?: Date;
    /**
     * Filters orders updated after the specified date and time (ISO 8601). This parameter is not
     * currently supported. If provided, the API returns `400` with `FILTER_NOT_SUPPORTED`.
     */
    lastUpdatedAfter?: Date;
    /**
     * Filters orders by status. Only one status is supported per request. Providing multiple
     * statuses returns `400` with `FILTER_NOT_SUPPORTED`.
     */
    orderStatuses?: OrderStatusGetOrders[];
    /**
     * Filters orders by fulfillment type. Not currently supported: Providing this parameter returns
     * `400` with `FILTER_NOT_SUPPORTED`
     */
    fulfillmentTypes?: FulfillmentTypeGetOrders[];
    /** Maximum number of orders to return per page. @default 100 */
    pageSize?: number;
    /**
     * Pagination token returned in `payload.nextToken` from the previous response. Use this token
     * to retrieve the next page of orders.
     */
    nextToken?: string;
  };

  export const getOrdersRequestSchema: Schema<GetOrdersRequest> = s.lazySchema(() =>
    s.object<GetOrdersRequest>({
      createdAfter: s.optional(s.dateTime()),
      createdBefore: s.optional(s.dateTime()),
      lastUpdatedAfter: s.optional(s.dateTime()),
      orderStatuses: s.optional(s.array(s.lazy(() => orderStatusGetOrdersSchema))),
      fulfillmentTypes: s.optional(s.array(s.lazy(() => fulfillmentTypeGetOrdersSchema))),
      pageSize: s.defaulted(s.int().check(s.gte(1), s.lte(200)), 100),
      nextToken: s.optional(s.string()),
    }),
  );

  export class GetOrdersError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOrdersError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type RefundOrderLinesRequestParams = {
    /** Purchase order identifier assigned by Walmart. */
    purchaseOrderId: string;
    body: RefundOrderLinesRequest;
  };

  export class RefundOrderLinesError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Declared<"errorList6", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<RefundOrderLinesError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 503, kind: "errorList6", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type ShipOrderLinesRequestParams = {
    /** Purchase order identifier assigned by Walmart. */
    purchaseOrderId: string;
    body: ShipOrderLinesRequest;
  };

  export class ShipOrderLinesError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<ShipOrderLinesError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type ShipOrderMultiPackageRequest = {
    /** Purchase order identifier assigned by Walmart. */
    purchaseOrderId: string;
    body: MultiPackageShipRequest;
  };

  export class ShipOrderMultiPackageError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Declared<"errorList6", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<ShipOrderMultiPackageError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 503, kind: "errorList6", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type UpdateShipmentStatusRequestParams = {
    /** Purchase order identifier assigned by Walmart. */
    purchaseOrderId: string;
    body: UpdateShipmentStatusRequest;
  };

  export class UpdateShipmentStatusError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Declared<"errorList6", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateShipmentStatusError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 503, kind: "errorList6", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type UpdateVerificationStatusRequestParams = {
    /** Purchase order identifier assigned by Walmart. */
    purchaseOrderId: string;
    body: UpdateVerificationStatusRequest;
  };

  export class UpdateVerificationStatusError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Declared<"errorList6", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateVerificationStatusError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 503, kind: "errorList6", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }
}
