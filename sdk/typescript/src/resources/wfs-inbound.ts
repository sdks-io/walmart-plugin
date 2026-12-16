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
  cancelInboundPlanResponseInternalSchema,
  type CancelInboundPlanResponse,
} from "../models/cancel-inbound-plan-response.js";
import {
  cancelSelfShipAppointmentRequestSchema,
  type CancelSelfShipAppointmentRequest,
} from "../models/cancel-self-ship-appointment-request.js";
import {
  cancelSelfShipAppointmentResponseInternalSchema,
  type CancelSelfShipAppointmentResponse,
} from "../models/cancel-self-ship-appointment-response.js";
import {
  commonContentUpdatePreviewInternalSchema,
  type CommonContentUpdatePreview,
} from "../models/common-content-update-preview.js";
import {
  commonErrorListFulfillmentInboundPlansInternalSchema,
  type CommonErrorListFulfillmentInboundPlans,
} from "../models/common-error-list-fulfillment-inbound-plans.js";
import {
  commonInboundOperationStatusInternalSchema,
  type CommonInboundOperationStatus,
} from "../models/common-inbound-operation-status.js";
import { commonShipmentInternalSchema, type CommonShipment } from "../models/common-shipment.js";
import {
  confirmDeliveryWindowOptionsResponseInternalSchema,
  type ConfirmDeliveryWindowOptionsResponse,
} from "../models/confirm-delivery-window-options-response.js";
import {
  confirmPackingOptionResponseInternalSchema,
  type ConfirmPackingOptionResponse,
} from "../models/confirm-packing-option-response.js";
import {
  confirmPlacementOptionResponseInternalSchema,
  type ConfirmPlacementOptionResponse,
} from "../models/confirm-placement-option-response.js";
import {
  confirmShipmentContentUpdatePreviewResponseInternalSchema,
  type ConfirmShipmentContentUpdatePreviewResponse,
} from "../models/confirm-shipment-content-update-preview-response.js";
import {
  confirmTransportationOptionsRequestInternalSchema,
  type ConfirmTransportationOptionsRequest,
} from "../models/confirm-transportation-options-request.js";
import {
  confirmTransportationOptionsResponseInternalSchema,
  type ConfirmTransportationOptionsResponse,
} from "../models/confirm-transportation-options-response.js";
import {
  createInboundPlanRequestInternalSchema,
  type CreateInboundPlanRequest,
} from "../models/create-inbound-plan-request.js";
import {
  createInboundPlanResponseInternalSchema,
  type CreateInboundPlanResponse,
} from "../models/create-inbound-plan-response.js";
import {
  createMarketplaceItemLabelsRequestInternalSchema,
  type CreateMarketplaceItemLabelsRequest,
} from "../models/create-marketplace-item-labels-request.js";
import {
  createMarketplaceItemLabelsResponseSchema,
  type CreateMarketplaceItemLabelsResponse,
} from "../models/create-marketplace-item-labels-response.js";
import { dateRangeFilterSchema, type DateRangeFilter } from "../models/date-range-filter.js";
import {
  generateDeliveryWindowOptionsResponseInternalSchema,
  type GenerateDeliveryWindowOptionsResponse,
} from "../models/generate-delivery-window-options-response.js";
import {
  generatePackingOptionsResponseInternalSchema,
  type GeneratePackingOptionsResponse,
} from "../models/generate-packing-options-response.js";
import {
  generatePlacementOptionsRequestInternalSchema,
  type GeneratePlacementOptionsRequest,
} from "../models/generate-placement-options-request.js";
import {
  generatePlacementOptionsResponseInternalSchema,
  type GeneratePlacementOptionsResponse,
} from "../models/generate-placement-options-response.js";
import {
  generateSelfShipAppointmentSlotsRequestSchema,
  type GenerateSelfShipAppointmentSlotsRequest,
} from "../models/generate-self-ship-appointment-slots-request.js";
import {
  generateSelfShipAppointmentSlotsResponseInternalSchema,
  type GenerateSelfShipAppointmentSlotsResponse,
} from "../models/generate-self-ship-appointment-slots-response.js";
import {
  generateShipmentContentUpdatePreviewsRequestInternalSchema,
  type GenerateShipmentContentUpdatePreviewsRequest,
} from "../models/generate-shipment-content-update-previews-request.js";
import {
  generateShipmentContentUpdatePreviewsResponseInternalSchema,
  type GenerateShipmentContentUpdatePreviewsResponse,
} from "../models/generate-shipment-content-update-previews-response.js";
import {
  generateTransportationOptionsRequestInternalSchema,
  type GenerateTransportationOptionsRequest,
} from "../models/generate-transportation-options-request.js";
import {
  generateTransportationOptionsResponseInternalSchema,
  type GenerateTransportationOptionsResponse,
} from "../models/generate-transportation-options-response.js";
import {
  getBillOfLadingResponseSchema,
  type GetBillOfLadingResponse,
} from "../models/get-bill-of-lading-response.js";
import {
  getDeliveryChallanDocumentResponseSchema,
  type GetDeliveryChallanDocumentResponse,
} from "../models/get-delivery-challan-document-response.js";
import {
  getItemEligibilityPreviewResponseSchema,
  type GetItemEligibilityPreviewResponse,
} from "../models/get-item-eligibility-preview-response.js";
import { getLabelsResponseSchema, type GetLabelsResponse } from "../models/get-labels-response.js";
import {
  getPrepInstructionsResponseSchema,
  type GetPrepInstructionsResponse,
} from "../models/get-prep-instructions-response.js";
import {
  getSelfShipAppointmentSlotsResponseInternalSchema,
  type GetSelfShipAppointmentSlotsResponse,
} from "../models/get-self-ship-appointment-slots-response.js";
import {
  getShipmentItemsByShipmentIdResponseInternalSchema,
  type GetShipmentItemsByShipmentIdResponse,
} from "../models/get-shipment-items-by-shipment-id-response.js";
import {
  getShipmentItemsResponseInternalSchema,
  type GetShipmentItemsResponse,
} from "../models/get-shipment-items-response.js";
import {
  getShipmentsResponseInternalSchema,
  type GetShipmentsResponse,
} from "../models/get-shipments-response.js";
import { inboundPlanInternalSchema, type InboundPlan } from "../models/inbound-plan.js";
import { labelTypeSchema, type LabelType } from "../models/label-type.js";
import {
  listDeliveryWindowOptionsResponseInternalSchema,
  type ListDeliveryWindowOptionsResponse,
} from "../models/list-delivery-window-options-response.js";
import {
  listInboundPlanBoxesResponseInternalSchema,
  type ListInboundPlanBoxesResponse,
} from "../models/list-inbound-plan-boxes-response.js";
import {
  listInboundPlanItemsResponseInternalSchema,
  type ListInboundPlanItemsResponse,
} from "../models/list-inbound-plan-items-response.js";
import {
  listInboundPlanPalletsResponseInternalSchema,
  type ListInboundPlanPalletsResponse,
} from "../models/list-inbound-plan-pallets-response.js";
import {
  listInboundPlansResponseInternalSchema,
  type ListInboundPlansResponse,
} from "../models/list-inbound-plans-response.js";
import {
  listItemComplianceDetailsResponseInternalSchema,
  type ListItemComplianceDetailsResponse,
} from "../models/list-item-compliance-details-response.js";
import {
  listPackingGroupBoxesResponseInternalSchema,
  type ListPackingGroupBoxesResponse,
} from "../models/list-packing-group-boxes-response.js";
import {
  listPackingGroupItemsResponseInternalSchema,
  type ListPackingGroupItemsResponse,
} from "../models/list-packing-group-items-response.js";
import {
  listPackingOptionsResponseInternalSchema,
  type ListPackingOptionsResponse,
} from "../models/list-packing-options-response.js";
import {
  listPlacementOptionsResponseInternalSchema,
  type ListPlacementOptionsResponse,
} from "../models/list-placement-options-response.js";
import {
  listPrepDetailsResponseInternalSchema,
  type ListPrepDetailsResponse,
} from "../models/list-prep-details-response.js";
import {
  listShipmentBoxesResponseInternalSchema,
  type ListShipmentBoxesResponse,
} from "../models/list-shipment-boxes-response.js";
import {
  listShipmentContentUpdatePreviewsResponseInternalSchema,
  type ListShipmentContentUpdatePreviewsResponse,
} from "../models/list-shipment-content-update-previews-response.js";
import {
  listShipmentItemsResponseInternalSchema,
  type ListShipmentItemsResponse,
} from "../models/list-shipment-items-response.js";
import {
  listShipmentPalletsResponseInternalSchema,
  type ListShipmentPalletsResponse,
} from "../models/list-shipment-pallets-response.js";
import {
  listTransportationOptionsResponseInternalSchema,
  type ListTransportationOptionsResponse,
} from "../models/list-transportation-options-response.js";
import { pageTypeSchema, type PageType } from "../models/page-type.js";
import {
  programGetItemEligibilityPreviewSchema,
  type ProgramGetItemEligibilityPreview,
} from "../models/program-get-item-eligibility-preview.js";
import {
  scheduleSelfShipAppointmentRequestSchema,
  type ScheduleSelfShipAppointmentRequest,
} from "../models/schedule-self-ship-appointment-request.js";
import {
  scheduleSelfShipAppointmentResponseInternalSchema,
  type ScheduleSelfShipAppointmentResponse,
} from "../models/schedule-self-ship-appointment-response.js";
import {
  setPackingInformationRequestInternalSchema,
  type SetPackingInformationRequest,
} from "../models/set-packing-information-request.js";
import {
  setPackingInformationResponseInternalSchema,
  type SetPackingInformationResponse,
} from "../models/set-packing-information-response.js";
import {
  setPrepDetailsRequestInternalSchema,
  type SetPrepDetailsRequest,
} from "../models/set-prep-details-request.js";
import {
  setPrepDetailsResponseInternalSchema,
  type SetPrepDetailsResponse,
} from "../models/set-prep-details-response.js";
import { shipmentStatusSchema, type ShipmentStatus } from "../models/shipment-status.js";
import { shipmentsQueryTypeSchema, type ShipmentsQueryType } from "../models/shipments-query-type.js";
import {
  updateInboundPlanNameRequestInternalSchema,
  type UpdateInboundPlanNameRequest,
} from "../models/update-inbound-plan-name-request.js";
import {
  updateItemComplianceDetailsRequestInternalSchema,
  type UpdateItemComplianceDetailsRequest,
} from "../models/update-item-compliance-details-request.js";
import {
  updateItemComplianceDetailsResponseInternalSchema,
  type UpdateItemComplianceDetailsResponse,
} from "../models/update-item-compliance-details-response.js";
import {
  updateShipmentNameRequestInternalSchema,
  type UpdateShipmentNameRequest,
} from "../models/update-shipment-name-request.js";
import {
  updateShipmentSourceAddressRequestInternalSchema,
  type UpdateShipmentSourceAddressRequest,
} from "../models/update-shipment-source-address-request.js";
import {
  updateShipmentSourceAddressResponseInternalSchema,
  type UpdateShipmentSourceAddressResponse,
} from "../models/update-shipment-source-address-response.js";
import {
  updateShipmentTrackingDetailsRequestInternalSchema,
  type UpdateShipmentTrackingDetailsRequest,
} from "../models/update-shipment-tracking-details-request.js";
import {
  updateShipmentTrackingDetailsResponseInternalSchema,
  type UpdateShipmentTrackingDetailsResponse,
} from "../models/update-shipment-tracking-details-response.js";
import type { Servers } from "../servers.js";

export class WfsInbound {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel an inbound plan
   *
   * @remarks
   * Cancels an inbound plan when its current status allows cancellation.
   *
   * @returns Accepted — operation submitted asynchronously.
   *
   * @throws {@link WfsInbound.CancelInboundPlanError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelInboundPlan(
    request: WfsInbound.CancelInboundPlanRequest,
    options?: RequestOptions,
  ): ApiPromise<CancelInboundPlanResponse, WfsInbound.CancelInboundPlanError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/cancel"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "plan-id", value: request.planId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: cancelInboundPlanResponseInternalSchema },
        errorFactory: WfsInbound.CancelInboundPlanError,
      },
      options,
    );
  }

  /**
   * Cancels a self-ship appointment for a shipment.
   *
   * @returns Accepted — operation submitted asynchronously.
   *
   * @throws {@link WfsInbound.CancelSelfShipAppointmentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelSelfShipAppointment(
    request: WfsInbound.CancelSelfShipAppointmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<CancelSelfShipAppointmentResponse, WfsInbound.CancelSelfShipAppointmentError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/self-ship-appointment-cancel",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "shipment-id", value: request.shipmentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: cancelSelfShipAppointmentRequestSchema },
      },
      {
        success: { kind: "json", schema: cancelSelfShipAppointmentResponseInternalSchema },
        errorFactory: WfsInbound.CancelSelfShipAppointmentError,
      },
      options,
    );
  }

  /**
   * Confirms the delivery window option for a shipment.
   *
   * @returns Accepted — operation submitted asynchronously.
   *
   * @throws {@link WfsInbound.ConfirmDeliveryWindowOptionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  confirmDeliveryWindowOptions(
    request: WfsInbound.ConfirmDeliveryWindowOptionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ConfirmDeliveryWindowOptionsResponse, WfsInbound.ConfirmDeliveryWindowOptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/delivery-window-options/{delivery-window-option-id}/confirm",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "shipment-id", value: request.shipmentId, schema: s.string() },
          { name: "delivery-window-option-id", value: request.deliveryWindowOptionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: confirmDeliveryWindowOptionsResponseInternalSchema },
        errorFactory: WfsInbound.ConfirmDeliveryWindowOptionsError,
      },
      options,
    );
  }

  /**
   * Confirms the packing option for an inbound plan.
   *
   * @returns Accepted — operation submitted asynchronously.
   *
   * @throws {@link WfsInbound.ConfirmPackingOptionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  confirmPackingOption(
    request: WfsInbound.ConfirmPackingOptionRequest,
    options?: RequestOptions,
  ): ApiPromise<ConfirmPackingOptionResponse, WfsInbound.ConfirmPackingOptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/packing-options/{packing-option-id}/confirm",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "packing-option-id", value: request.packingOptionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: confirmPackingOptionResponseInternalSchema },
        errorFactory: WfsInbound.ConfirmPackingOptionError,
      },
      options,
    );
  }

  /**
   * Confirms a placement option for an inbound plan.
   *
   * @returns Accepted — operation submitted asynchronously.
   *
   * @throws {@link WfsInbound.ConfirmPlacementOptionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  confirmPlacementOption(
    request: WfsInbound.ConfirmPlacementOptionRequest,
    options?: RequestOptions,
  ): ApiPromise<ConfirmPlacementOptionResponse, WfsInbound.ConfirmPlacementOptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/placement-options/{placement-option-id}/confirm",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "placement-option-id", value: request.placementOptionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: confirmPlacementOptionResponseInternalSchema },
        errorFactory: WfsInbound.ConfirmPlacementOptionError,
      },
      options,
    );
  }

  /**
   * Confirms a shipment content update preview and applies the changes to the shipment.
   *
   * @returns Accepted — operation submitted asynchronously.
   *
   * @throws {@link WfsInbound.ConfirmShipmentContentUpdatePreviewError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  confirmShipmentContentUpdatePreview(
    request: WfsInbound.ConfirmShipmentContentUpdatePreviewRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ConfirmShipmentContentUpdatePreviewResponse,
    WfsInbound.ConfirmShipmentContentUpdatePreviewError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews/{content-update-preview-id}/confirm",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "shipment-id", value: request.shipmentId, schema: s.string() },
          { name: "content-update-preview-id", value: request.contentUpdatePreviewId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: confirmShipmentContentUpdatePreviewResponseInternalSchema },
        errorFactory: WfsInbound.ConfirmShipmentContentUpdatePreviewError,
      },
      options,
    );
  }

  /**
   * Confirms the transportation options for an inbound plan.
   *
   * @returns Accepted — operation submitted asynchronously.
   *
   * @throws {@link WfsInbound.ConfirmTransportationOptionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  confirmTransportationOptions(
    request: WfsInbound.ConfirmTransportationOptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<ConfirmTransportationOptionsResponse, WfsInbound.ConfirmTransportationOptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/transportation-options/confirm",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "plan-id", value: request.planId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: confirmTransportationOptionsRequestInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: confirmTransportationOptionsResponseInternalSchema },
        errorFactory: WfsInbound.ConfirmTransportationOptionsError,
      },
      options,
    );
  }

  /**
   * Create an inbound plan
   *
   * @remarks
   * Creates an inbound plan for items to be shipped to Walmart fulfillment centers.
   *
   * @returns Accepted — operation submitted asynchronously.
   *
   * @throws {@link WfsInbound.CreateInboundPlanError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createInboundPlan(
    request: WfsInbound.CreateInboundPlanRequestParams,
    options?: RequestOptions,
  ): ApiPromise<CreateInboundPlanResponse, WfsInbound.CreateInboundPlanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/fulfillment/inbound/plans"),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createInboundPlanRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createInboundPlanResponseInternalSchema },
        errorFactory: WfsInbound.CreateInboundPlanError,
      },
      options,
    );
  }

  /**
   * Creates item labels for a given list of MSKUs.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.CreateMarketplaceItemLabelsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createMarketplaceItemLabels(
    request: WfsInbound.CreateMarketplaceItemLabelsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<CreateMarketplaceItemLabelsResponse, WfsInbound.CreateMarketplaceItemLabelsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/fulfillment/inbound/items/labels"),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createMarketplaceItemLabelsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createMarketplaceItemLabelsResponseSchema },
        errorFactory: WfsInbound.CreateMarketplaceItemLabelsError,
      },
      options,
    );
  }

  /**
   * Generates delivery window options for a given shipment. This is an asynchronous operation.
   *
   * @returns Accepted — operation submitted asynchronously.
   *
   * @throws {@link WfsInbound.GenerateDeliveryWindowOptionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  generateDeliveryWindowOptions(
    request: WfsInbound.GenerateDeliveryWindowOptionsRequest,
    options?: RequestOptions,
  ): ApiPromise<GenerateDeliveryWindowOptionsResponse, WfsInbound.GenerateDeliveryWindowOptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/delivery-window-options",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "shipment-id", value: request.shipmentId, schema: s.string() },
        ],
        query: [{ name: "scac", value: request.scac, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: generateDeliveryWindowOptionsResponseInternalSchema },
        errorFactory: WfsInbound.GenerateDeliveryWindowOptionsError,
      },
      options,
    );
  }

  /**
   * Generates packing options for an inbound plan. This is an asynchronous operation.
   *
   * @returns Accepted — operation submitted asynchronously.
   *
   * @throws {@link WfsInbound.GeneratePackingOptionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  generatePackingOptions(
    request: WfsInbound.GeneratePackingOptionsRequest,
    options?: RequestOptions,
  ): ApiPromise<GeneratePackingOptionsResponse, WfsInbound.GeneratePackingOptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/packing-options",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "plan-id", value: request.planId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: generatePackingOptionsResponseInternalSchema },
        errorFactory: WfsInbound.GeneratePackingOptionsError,
      },
      options,
    );
  }

  /**
   * Generates placement options for an inbound plan. This is an asynchronous operation.
   *
   * @returns Accepted — operation submitted asynchronously.
   *
   * @throws {@link WfsInbound.GeneratePlacementOptionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  generatePlacementOptions(
    request: WfsInbound.GeneratePlacementOptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<GeneratePlacementOptionsResponse, WfsInbound.GeneratePlacementOptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/placement-options",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "plan-id", value: request.planId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: generatePlacementOptionsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: generatePlacementOptionsResponseInternalSchema },
        errorFactory: WfsInbound.GeneratePlacementOptionsError,
      },
      options,
    );
  }

  /**
   * Generates a list of self-ship appointment slots for a given shipment. This is an asynchronous
   * operation.
   *
   * @returns Accepted — operation submitted asynchronously.
   *
   * @throws {@link WfsInbound.GenerateSelfShipAppointmentSlotsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  generateSelfShipAppointmentSlots(
    request: WfsInbound.GenerateSelfShipAppointmentSlotsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<GenerateSelfShipAppointmentSlotsResponse, WfsInbound.GenerateSelfShipAppointmentSlotsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/self-ship-appointment-slots",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "shipment-id", value: request.shipmentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: generateSelfShipAppointmentSlotsRequestSchema },
      },
      {
        success: { kind: "json", schema: generateSelfShipAppointmentSlotsResponseInternalSchema },
        errorFactory: WfsInbound.GenerateSelfShipAppointmentSlotsError,
      },
      options,
    );
  }

  /**
   * Generates content update previews for a given shipment and set of intended updates.
   *
   * @returns Accepted — operation submitted asynchronously.
   *
   * @throws {@link WfsInbound.GenerateShipmentContentUpdatePreviewsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  generateShipmentContentUpdatePreviews(
    request: WfsInbound.GenerateShipmentContentUpdatePreviewsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<
    GenerateShipmentContentUpdatePreviewsResponse,
    WfsInbound.GenerateShipmentContentUpdatePreviewsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "shipment-id", value: request.shipmentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: generateShipmentContentUpdatePreviewsRequestInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: generateShipmentContentUpdatePreviewsResponseInternalSchema },
        errorFactory: WfsInbound.GenerateShipmentContentUpdatePreviewsError,
      },
      options,
    );
  }

  /**
   * Generates transportation options for a placement option. This is an asynchronous operation.
   *
   * @returns Accepted — operation submitted asynchronously.
   *
   * @throws {@link WfsInbound.GenerateTransportationOptionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  generateTransportationOptions(
    request: WfsInbound.GenerateTransportationOptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<GenerateTransportationOptionsResponse, WfsInbound.GenerateTransportationOptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/transportation-options",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "plan-id", value: request.planId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: generateTransportationOptionsRequestInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: generateTransportationOptionsResponseInternalSchema },
        errorFactory: WfsInbound.GenerateTransportationOptionsError,
      },
      options,
    );
  }

  /**
   * Returns a short-lived download URL for a shipment's bill of lading.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.GetBillOfLadingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBillOfLading(
    request: WfsInbound.GetBillOfLadingRequest,
    options?: RequestOptions,
  ): ApiPromise<GetBillOfLadingResponse, WfsInbound.GetBillOfLadingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/shipments/{shipment-id}/bill-of-lading",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "shipment-id", value: request.shipmentId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getBillOfLadingResponseSchema },
        errorFactory: WfsInbound.GetBillOfLadingError,
      },
      options,
    );
  }

  /**
   * Returns the delivery challan document for a given shipment.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.GetDeliveryChallanDocumentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDeliveryChallanDocument(
    request: WfsInbound.GetDeliveryChallanDocumentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDeliveryChallanDocumentResponse, WfsInbound.GetDeliveryChallanDocumentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/delivery-challan-document",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "shipment-id", value: request.shipmentId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDeliveryChallanDocumentResponseSchema },
        errorFactory: WfsInbound.GetDeliveryChallanDocumentError,
      },
      options,
    );
  }

  /**
   * Get inbound operation status
   *
   * @remarks
   * Retrieves the status of an inbound plan operation, such as creating or canceling a plan.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.GetInboundOperationStatusError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getInboundOperationStatus(
    request: WfsInbound.GetInboundOperationStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<CommonInboundOperationStatus, WfsInbound.GetInboundOperationStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/fulfillment/inbound/operations/{operation-id}"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "operation-id", value: request.operationId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: commonInboundOperationStatusInternalSchema },
        errorFactory: WfsInbound.GetInboundOperationStatusError,
      },
      options,
    );
  }

  /**
   * Get an inbound plan
   *
   * @remarks
   * Retrieves the details of an inbound plan.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.GetInboundPlanError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getInboundPlan(
    request: WfsInbound.GetInboundPlanRequest,
    options?: RequestOptions,
  ): ApiPromise<InboundPlan, WfsInbound.GetInboundPlanError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "plan-id", value: request.planId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: inboundPlanInternalSchema },
        errorFactory: WfsInbound.GetInboundPlanError,
      },
      options,
    );
  }

  /**
   * Get an item eligibility preview
   *
   * @remarks
   * Checks whether an item is eligible for the specified program.
   *
   * @returns Eligibility preview resolved successfully.
   *
   * @throws {@link WfsInbound.GetItemEligibilityPreviewError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getItemEligibilityPreview(
    request: WfsInbound.GetItemEligibilityPreviewRequest,
    options?: RequestOptions,
  ): ApiPromise<GetItemEligibilityPreviewResponse, WfsInbound.GetItemEligibilityPreviewError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/fulfillment/inbound/eligibility/item-preview"),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [
          { name: "itemId", value: request.itemId, schema: s.string() },
          { name: "program", value: request.program, schema: programGetItemEligibilityPreviewSchema },
          { name: "marketplaceIds", value: request.marketplaceIds, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getItemEligibilityPreviewResponseSchema },
        errorFactory: WfsInbound.GetItemEligibilityPreviewError,
      },
      options,
    );
  }

  /**
   * Returns a short-lived download URL for a shipment's package/pallet labels.
   *
   * @remarks
   * Returns package/pallet labels for faster and more accurate shipment processing at the Walmart
   * fulfillment center.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.GetLabelsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLabels(
    request: WfsInbound.GetLabelsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetLabelsResponse, WfsInbound.GetLabelsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/shipments/{shipment-id}/labels",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "shipment-id", value: request.shipmentId, schema: s.string() }],
        query: [
          { name: "pageType", value: request.pageType, schema: pageTypeSchema },
          { name: "labelType", value: request.labelType, schema: labelTypeSchema },
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "pageStartIndex", value: request.pageStartIndex, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getLabelsResponseSchema },
        errorFactory: WfsInbound.GetLabelsError,
      },
      options,
    );
  }

  /**
   * Returns prep instructions for a list of seller SKUs or ASINs.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.GetPrepInstructionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPrepInstructions(
    request: WfsInbound.GetPrepInstructionsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPrepInstructionsResponse, WfsInbound.GetPrepInstructionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/fulfillment/inbound/items/prep-instructions"),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [
          { name: "shipToCountryCode", value: request.shipToCountryCode, schema: s.string() },
          { name: "sellerSkuList", value: request.sellerSkuList, schema: s.optional(s.array(s.string())) },
          { name: "asinList", value: request.asinList, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPrepInstructionsResponseSchema },
        errorFactory: WfsInbound.GetPrepInstructionsError,
      },
      options,
    );
  }

  /**
   * Retrieves a list of self-ship appointment slots for a shipment.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.GetSelfShipAppointmentSlotsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSelfShipAppointmentSlots(
    request: WfsInbound.GetSelfShipAppointmentSlotsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSelfShipAppointmentSlotsResponse, WfsInbound.GetSelfShipAppointmentSlotsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/self-ship-appointment-slots",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "shipment-id", value: request.shipmentId, schema: s.string() },
        ],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "paginationToken", value: request.paginationToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSelfShipAppointmentSlotsResponseInternalSchema },
        errorFactory: WfsInbound.GetSelfShipAppointmentSlotsError,
      },
      options,
    );
  }

  /**
   * Provides the full details of a shipment within an inbound plan.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.GetShipmentError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getShipment(
    request: WfsInbound.GetShipmentRequest,
    options?: RequestOptions,
  ): ApiPromise<CommonShipment, WfsInbound.GetShipmentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "shipment-id", value: request.shipmentId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: commonShipmentInternalSchema },
        errorFactory: WfsInbound.GetShipmentError,
      },
      options,
    );
  }

  /**
   * Retrieves the full details of a specific content update preview.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.GetShipmentContentUpdatePreviewError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getShipmentContentUpdatePreview(
    request: WfsInbound.GetShipmentContentUpdatePreviewRequest,
    options?: RequestOptions,
  ): ApiPromise<CommonContentUpdatePreview, WfsInbound.GetShipmentContentUpdatePreviewError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews/{content-update-preview-id}",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "shipment-id", value: request.shipmentId, schema: s.string() },
          { name: "content-update-preview-id", value: request.contentUpdatePreviewId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: commonContentUpdatePreviewInternalSchema },
        errorFactory: WfsInbound.GetShipmentContentUpdatePreviewError,
      },
      options,
    );
  }

  /**
   * Returns a seller's shipment items matching the provided date-range filter.
   *
   * @remarks
   * : net-new v4 operation (source-to-target: SAME operationId upstream and downstream). Unlike
   * `getShipmentItemsByShipmentId` and `listShipmentItems`, this op is NOT shipment- or plan-scoped
   * -- it searches item rows across ALL of a seller's shipments, date- filtered. Field naming
   * deliberately uses the Amazon SP-API-parity names `sellerSku`/ `fulfillmentNetworkSKU` (per
   * explicit mapping instructions) rather than the `msku`/`fnsku` shorthand its
   * shipment-/plan-scoped siblings settled on -- this is a genuinely new v4 response shape with no
   * naming precedent of its own to preserve.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.GetShipmentItemsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getShipmentItems(
    request: WfsInbound.GetShipmentItemsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetShipmentItemsResponse, WfsInbound.GetShipmentItemsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/fulfillment/inbound/shipment-items"),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [
          {
            name: "dateRangeFilter",
            value: request.dateRangeFilter,
            schema: s.optional(s.lazy(() => dateRangeFilterSchema)),
          },
          { name: "dateRangeValue", value: request.dateRangeValue, schema: s.optional(s.string()) },
          { name: "pageSize", value: request.pageSize, schema: s.defaulted(s.int(), 10) },
          { name: "paginationToken", value: request.paginationToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getShipmentItemsResponseInternalSchema },
        errorFactory: WfsInbound.GetShipmentItemsError,
      },
      options,
    );
  }

  /**
   * Returns a paginated list of items in a confirmed inbound shipment, looked up directly by
   * shipment identifier.
   *
   * @remarks
   * : net-new v4 operation (source-to-target: SAME operationId upstream and downstream). Unlike
   * listShipmentItems, this op is NOT inboundPlan-scoped -- it reads a CONFIRMED shipment directly
   * by shipmentId (the upstream shipmentRefId / externalReferenceId), with no draft-lookup
   * fallback.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.GetShipmentItemsByShipmentIdError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getShipmentItemsByShipmentId(
    request: WfsInbound.GetShipmentItemsByShipmentIdRequest,
    options?: RequestOptions,
  ): ApiPromise<GetShipmentItemsByShipmentIdResponse, WfsInbound.GetShipmentItemsByShipmentIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/shipments/{shipment-id}/items",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "shipment-id", value: request.shipmentId, schema: s.string() }],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.defaulted(s.int(), 10) },
          { name: "paginationToken", value: request.paginationToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getShipmentItemsByShipmentIdResponseInternalSchema },
        errorFactory: WfsInbound.GetShipmentItemsByShipmentIdError,
      },
      options,
    );
  }

  /**
   * Returns a seller's shipments matching the provided filters.
   *
   * @remarks
   * : net-new v4 operation (source-to-target: SAME operationId upstream and downstream). Unlike
   * every shipment op above, this is NOT plan- or shipment-scoped -- it searches across ALL of a
   * seller's shipments. Behavior is driven by `queryType`:
   *   - `SHIPMENT`: requires exactly one of `shipmentIdList` or `shipmentStatusList` (never both,
   *     never neither -- , tightened to match an upstream spec update).
   *   - `DATE_RANGE`: requires `lastUpdatedAfter` (`lastUpdatedBefore` is optional);
   *     `shipmentStatusList` may be supplied as an additional filter.
   *   - `NEXT_TOKEN`: requires `paginationToken` (the value returned in a previous response's
   *     `pagination.nextToken`) to fetch the next page of the SAME query; resend the original
   *     `shipmentIdList`/`shipmentStatusList`/`lastUpdatedAfter`/`lastUpdatedBefore` filters, since
   *     `paginationToken` only encodes the paging cursor, not the filters themselves.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.GetShipmentsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getShipments(
    request: WfsInbound.GetShipmentsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetShipmentsResponse, WfsInbound.GetShipmentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/fulfillment/inbound/shipments"),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [
          { name: "queryType", value: request.queryType, schema: shipmentsQueryTypeSchema },
          {
            name: "shipmentIdList",
            value: request.shipmentIdList,
            schema: s.optional(s.array(s.string())),
            style: "csv",
          },
          {
            name: "shipmentStatusList",
            value: request.shipmentStatusList,
            schema: s.optional(s.array(s.lazy(() => shipmentStatusSchema))),
            style: "csv",
          },
          { name: "lastUpdatedAfter", value: request.lastUpdatedAfter, schema: s.optional(s.string()) },
          { name: "lastUpdatedBefore", value: request.lastUpdatedBefore, schema: s.optional(s.string()) },
          { name: "paginationToken", value: request.paginationToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getShipmentsResponseInternalSchema },
        errorFactory: WfsInbound.GetShipmentsError,
      },
      options,
    );
  }

  /**
   * Retrieves a paginated list of delivery window options for a shipment.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.ListDeliveryWindowOptionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDeliveryWindowOptions(
    request: WfsInbound.ListDeliveryWindowOptionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDeliveryWindowOptionsResponse, WfsInbound.ListDeliveryWindowOptionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/delivery-window-options",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "shipment-id", value: request.shipmentId, schema: s.string() },
        ],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "paginationToken", value: request.paginationToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDeliveryWindowOptionsResponseInternalSchema },
        errorFactory: WfsInbound.ListDeliveryWindowOptionsError,
      },
      options,
    );
  }

  /**
   * List inbound plan boxes
   *
   * @remarks
   * Retrieves a paginated list of shipping boxes included in an inbound plan.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.ListInboundPlanBoxesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInboundPlanBoxes(
    request: WfsInbound.ListInboundPlanBoxesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListInboundPlanBoxesResponse, WfsInbound.ListInboundPlanBoxesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/boxes"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "plan-id", value: request.planId, schema: s.string() }],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "paginationToken", value: request.paginationToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listInboundPlanBoxesResponseInternalSchema },
        errorFactory: WfsInbound.ListInboundPlanBoxesError,
      },
      options,
    );
  }

  /**
   * List inbound plan items
   *
   * @remarks
   * Retrieves a paginated list of items in an inbound plan.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.ListInboundPlanItemsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInboundPlanItems(
    request: WfsInbound.ListInboundPlanItemsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListInboundPlanItemsResponse, WfsInbound.ListInboundPlanItemsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/items"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "plan-id", value: request.planId, schema: s.string() }],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "paginationToken", value: request.paginationToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listInboundPlanItemsResponseInternalSchema },
        errorFactory: WfsInbound.ListInboundPlanItemsError,
      },
      options,
    );
  }

  /**
   * Provides a paginated list of pallet packages in an inbound plan.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.ListInboundPlanPalletsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInboundPlanPallets(
    request: WfsInbound.ListInboundPlanPalletsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListInboundPlanPalletsResponse, WfsInbound.ListInboundPlanPalletsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/pallets"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "plan-id", value: request.planId, schema: s.string() }],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "paginationToken", value: request.paginationToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listInboundPlanPalletsResponseInternalSchema },
        errorFactory: WfsInbound.ListInboundPlanPalletsError,
      },
      options,
    );
  }

  /**
   * List inbound plans
   *
   * @remarks
   * Retrieves a paginated list of inbound plans. Filter by status, sort the results, and use
   * `paginationToken` to retrieve subsequent pages.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.ListInboundPlansError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInboundPlans(
    request: WfsInbound.ListInboundPlansRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListInboundPlansResponse, WfsInbound.ListInboundPlansError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/fulfillment/inbound/plans"),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.defaulted(s.int(), 10) },
          { name: "paginationToken", value: request.paginationToken, schema: s.optional(s.string()) },
          { name: "status", value: request.status, schema: s.optional(s.string()) },
          { name: "sortBy", value: request.sortBy, schema: s.optional(s.string()) },
          { name: "sortOrder", value: request.sortOrder, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listInboundPlansResponseInternalSchema },
        errorFactory: WfsInbound.ListInboundPlansError,
      },
      options,
    );
  }

  /**
   * List compliance details for a given list of MSKUs.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.ListItemComplianceDetailsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listItemComplianceDetails(
    request: WfsInbound.ListItemComplianceDetailsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListItemComplianceDetailsResponse, WfsInbound.ListItemComplianceDetailsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/fulfillment/inbound/items/compliance"),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [
          { name: "mskus", value: request.mskus, schema: s.array(s.string()) },
          { name: "marketplaceId", value: request.marketplaceId, schema: s.string() },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listItemComplianceDetailsResponseInternalSchema },
        errorFactory: WfsInbound.ListItemComplianceDetailsError,
      },
      options,
    );
  }

  /**
   * Retrieves a page of boxes in a given packing group.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.ListPackingGroupBoxesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPackingGroupBoxes(
    request: WfsInbound.ListPackingGroupBoxesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPackingGroupBoxesResponse, WfsInbound.ListPackingGroupBoxesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/packing-groups/{packing-group-id}/boxes",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "packing-group-id", value: request.packingGroupId, schema: s.string() },
        ],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "paginationToken", value: request.paginationToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPackingGroupBoxesResponseInternalSchema },
        errorFactory: WfsInbound.ListPackingGroupBoxesError,
      },
      options,
    );
  }

  /**
   * Retrieves a page of items in a given packing group.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.ListPackingGroupItemsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPackingGroupItems(
    request: WfsInbound.ListPackingGroupItemsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPackingGroupItemsResponse, WfsInbound.ListPackingGroupItemsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/packing-groups/{packing-group-id}/items",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "packing-group-id", value: request.packingGroupId, schema: s.string() },
        ],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "paginationToken", value: request.paginationToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPackingGroupItemsResponseInternalSchema },
        errorFactory: WfsInbound.ListPackingGroupItemsError,
      },
      options,
    );
  }

  /**
   * Retrieves a list of packing options for an inbound plan.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.ListPackingOptionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPackingOptions(
    request: WfsInbound.ListPackingOptionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPackingOptionsResponse, WfsInbound.ListPackingOptionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/packing-options",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "plan-id", value: request.planId, schema: s.string() }],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "paginationToken", value: request.paginationToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPackingOptionsResponseInternalSchema },
        errorFactory: WfsInbound.ListPackingOptionsError,
      },
      options,
    );
  }

  /**
   * Retrieves a list of placement options for an inbound plan.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.ListPlacementOptionsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPlacementOptions(
    request: WfsInbound.ListPlacementOptionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPlacementOptionsResponse, WfsInbound.ListPlacementOptionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/placement-options",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "plan-id", value: request.planId, schema: s.string() }],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "paginationToken", value: request.paginationToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPlacementOptionsResponseInternalSchema },
        errorFactory: WfsInbound.ListPlacementOptionsError,
      },
      options,
    );
  }

  /**
   * Returns prep details for a list of MSKUs.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.ListPrepDetailsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPrepDetails(
    request: WfsInbound.ListPrepDetailsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPrepDetailsResponse, WfsInbound.ListPrepDetailsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/fulfillment/inbound/items/prep-details"),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [
          { name: "marketplaceId", value: request.marketplaceId, schema: s.string() },
          { name: "mskus", value: request.mskus, schema: s.array(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPrepDetailsResponseInternalSchema },
        errorFactory: WfsInbound.ListPrepDetailsError,
      },
      options,
    );
  }

  /**
   * Provides a paginated list of box packages in a shipment.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.ListShipmentBoxesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listShipmentBoxes(
    request: WfsInbound.ListShipmentBoxesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListShipmentBoxesResponse, WfsInbound.ListShipmentBoxesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/boxes",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "shipment-id", value: request.shipmentId, schema: s.string() },
        ],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "paginationToken", value: request.paginationToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listShipmentBoxesResponseInternalSchema },
        errorFactory: WfsInbound.ListShipmentBoxesError,
      },
      options,
    );
  }

  /**
   * Retrieves a paginated list of content update previews for a given shipment.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.ListShipmentContentUpdatePreviewsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listShipmentContentUpdatePreviews(
    request: WfsInbound.ListShipmentContentUpdatePreviewsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListShipmentContentUpdatePreviewsResponse,
    WfsInbound.ListShipmentContentUpdatePreviewsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "shipment-id", value: request.shipmentId, schema: s.string() },
        ],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "paginationToken", value: request.paginationToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listShipmentContentUpdatePreviewsResponseInternalSchema },
        errorFactory: WfsInbound.ListShipmentContentUpdatePreviewsError,
      },
      options,
    );
  }

  /**
   * Provides a paginated list of item packages in a shipment.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.ListShipmentItemsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listShipmentItems(
    request: WfsInbound.ListShipmentItemsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListShipmentItemsResponse, WfsInbound.ListShipmentItemsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/items",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "shipment-id", value: request.shipmentId, schema: s.string() },
        ],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "paginationToken", value: request.paginationToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listShipmentItemsResponseInternalSchema },
        errorFactory: WfsInbound.ListShipmentItemsError,
      },
      options,
    );
  }

  /**
   * Provides a paginated list of pallet packages in a shipment.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.ListShipmentPalletsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listShipmentPallets(
    request: WfsInbound.ListShipmentPalletsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListShipmentPalletsResponse, WfsInbound.ListShipmentPalletsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/pallets",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "shipment-id", value: request.shipmentId, schema: s.string() },
        ],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "paginationToken", value: request.paginationToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listShipmentPalletsResponseInternalSchema },
        errorFactory: WfsInbound.ListShipmentPalletsError,
      },
      options,
    );
  }

  /**
   * Retrieves a list of transportation options for a placement option.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.ListTransportationOptionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTransportationOptions(
    request: WfsInbound.ListTransportationOptionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListTransportationOptionsResponse, WfsInbound.ListTransportationOptionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/transportation-options",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "plan-id", value: request.planId, schema: s.string() }],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "paginationToken", value: request.paginationToken, schema: s.optional(s.string()) },
          { name: "placementOptionId", value: request.placementOptionId, schema: s.optional(s.string()) },
          { name: "shipmentId", value: request.shipmentId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTransportationOptionsResponseInternalSchema },
        errorFactory: WfsInbound.ListTransportationOptionsError,
      },
      options,
    );
  }

  /**
   * Confirms and schedules a self-ship appointment slot for a shipment.
   *
   * @returns Success
   *
   * @throws {@link WfsInbound.ScheduleSelfShipAppointmentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  scheduleSelfShipAppointment(
    request: WfsInbound.ScheduleSelfShipAppointmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<ScheduleSelfShipAppointmentResponse, WfsInbound.ScheduleSelfShipAppointmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/self-ship-appointment-slots/{slot-id}/schedule",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "shipment-id", value: request.shipmentId, schema: s.string() },
          { name: "slot-id", value: request.slotId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: scheduleSelfShipAppointmentRequestSchema },
      },
      {
        success: { kind: "json", schema: scheduleSelfShipAppointmentResponseInternalSchema },
        errorFactory: WfsInbound.ScheduleSelfShipAppointmentError,
      },
      options,
    );
  }

  /**
   * Sets packing information for an inbound plan.
   *
   * @returns Accepted — operation submitted asynchronously.
   *
   * @throws {@link WfsInbound.SetPackingInformationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setPackingInformation(
    request: WfsInbound.SetPackingInformationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<SetPackingInformationResponse, WfsInbound.SetPackingInformationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/packing-information",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "plan-id", value: request.planId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: setPackingInformationRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: setPackingInformationResponseInternalSchema },
        errorFactory: WfsInbound.SetPackingInformationError,
      },
      options,
    );
  }

  /**
   * Sets prep details for a list of MSKUs.
   *
   * @returns Accepted — operation submitted asynchronously.
   *
   * @throws {@link WfsInbound.SetPrepDetailsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setPrepDetails(
    request: WfsInbound.SetPrepDetailsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<SetPrepDetailsResponse, WfsInbound.SetPrepDetailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/fulfillment/inbound/items/prep-details"),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: setPrepDetailsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: setPrepDetailsResponseInternalSchema },
        errorFactory: WfsInbound.SetPrepDetailsError,
      },
      options,
    );
  }

  /**
   * Update an inbound plan name
   *
   * @remarks
   * Updates the name of an existing inbound plan.
   *
   * @returns No content — name updated successfully.
   *
   * @throws {@link WfsInbound.UpdateInboundPlanNameError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateInboundPlanName(
    request: WfsInbound.UpdateInboundPlanNameRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, WfsInbound.UpdateInboundPlanNameError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/name"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "plan-id", value: request.planId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateInboundPlanNameRequestInternalSchema },
      },
      {
        success: { kind: "empty" },
        errorFactory: WfsInbound.UpdateInboundPlanNameError,
      },
      options,
    );
  }

  /**
   * Update compliance details for a given MSKU.
   *
   * @returns Accepted — operation submitted asynchronously.
   *
   * @throws {@link WfsInbound.UpdateItemComplianceDetailsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateItemComplianceDetails(
    request: WfsInbound.UpdateItemComplianceDetailsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<UpdateItemComplianceDetailsResponse, WfsInbound.UpdateItemComplianceDetailsError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/fulfillment/inbound/items/compliance"),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [{ name: "marketplaceId", value: request.marketplaceId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateItemComplianceDetailsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: updateItemComplianceDetailsResponseInternalSchema },
        errorFactory: WfsInbound.UpdateItemComplianceDetailsError,
      },
      options,
    );
  }

  /**
   * Updates the name of an existing shipment.
   *
   * @returns No content — name updated successfully.
   *
   * @throws {@link WfsInbound.UpdateShipmentNameError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateShipmentName(
    request: WfsInbound.UpdateShipmentNameRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, WfsInbound.UpdateShipmentNameError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/name",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "shipment-id", value: request.shipmentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateShipmentNameRequestInternalSchema },
      },
      {
        success: { kind: "empty" },
        errorFactory: WfsInbound.UpdateShipmentNameError,
      },
      options,
    );
  }

  /**
   * Updates the source address for a shipment.
   *
   * @returns Accepted — operation submitted asynchronously.
   *
   * @throws {@link WfsInbound.UpdateShipmentSourceAddressError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateShipmentSourceAddress(
    request: WfsInbound.UpdateShipmentSourceAddressRequestParams,
    options?: RequestOptions,
  ): ApiPromise<UpdateShipmentSourceAddressResponse, WfsInbound.UpdateShipmentSourceAddressError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/source-address",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "shipment-id", value: request.shipmentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateShipmentSourceAddressRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: updateShipmentSourceAddressResponseInternalSchema },
        errorFactory: WfsInbound.UpdateShipmentSourceAddressError,
      },
      options,
    );
  }

  /**
   * Updates tracking details for a shipment.
   *
   * @returns Accepted — operation submitted asynchronously.
   *
   * @throws {@link WfsInbound.UpdateShipmentTrackingDetailsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateShipmentTrackingDetails(
    request: WfsInbound.UpdateShipmentTrackingDetailsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<UpdateShipmentTrackingDetailsResponse, WfsInbound.UpdateShipmentTrackingDetailsError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/tracking-details",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "plan-id", value: request.planId, schema: s.string() },
          { name: "shipment-id", value: request.shipmentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: updateShipmentTrackingDetailsRequestInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: updateShipmentTrackingDetailsResponseInternalSchema },
        errorFactory: WfsInbound.UpdateShipmentTrackingDetailsError,
      },
      options,
    );
  }
}

export namespace WfsInbound {
  export type CancelInboundPlanRequest = {
    /** Unique identifier of the inbound plan. */
    planId: string;
  };

  export class CancelInboundPlanError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelInboundPlanError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type CancelSelfShipAppointmentRequestParams = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** Identifier of a shipment. */
    shipmentId: string;
    body: CancelSelfShipAppointmentRequest;
  };

  export class CancelSelfShipAppointmentError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelSelfShipAppointmentError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ConfirmDeliveryWindowOptionsRequest = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** The shipment to confirm the delivery window option for. */
    shipmentId: string;
    /** The ID of the delivery window option to be confirmed. */
    deliveryWindowOptionId: string;
  };

  export class ConfirmDeliveryWindowOptionsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfirmDeliveryWindowOptionsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ConfirmPackingOptionRequest = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** Identifier of a packing option. */
    packingOptionId: string;
  };

  export class ConfirmPackingOptionError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfirmPackingOptionError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ConfirmPlacementOptionRequest = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** The identifier of a placement option. */
    placementOptionId: string;
  };

  export class ConfirmPlacementOptionError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfirmPlacementOptionError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ConfirmShipmentContentUpdatePreviewRequest = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** Identifier of a shipment. */
    shipmentId: string;
    /** Identifier of a content update preview. */
    contentUpdatePreviewId: string;
  };

  export class ConfirmShipmentContentUpdatePreviewError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfirmShipmentContentUpdatePreviewError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ConfirmTransportationOptionsRequestParams = {
    /** Identifier of an inbound plan. */
    planId: string;
    body: ConfirmTransportationOptionsRequest;
  };

  export class ConfirmTransportationOptionsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfirmTransportationOptionsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type CreateInboundPlanRequestParams = {
    body: CreateInboundPlanRequest;
  };

  export class CreateInboundPlanError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateInboundPlanError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type CreateMarketplaceItemLabelsRequestParams = {
    body: CreateMarketplaceItemLabelsRequest;
  };

  export class CreateMarketplaceItemLabelsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMarketplaceItemLabelsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type GenerateDeliveryWindowOptionsRequest = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** The shipment to generate delivery window options for. */
    shipmentId: string;
    /**
     * Walmart extension (not in SP-API). Standard Carrier Alpha Code of the carrier delivering the
     * shipment, case preserved. Supplying it generates drop trailer windows; omitting it generates
     * live unload windows. The delivery type chosen here is kept when a generated window is
     * confirmed. Carrier existence and drop trailer eligibility are validated when the window is
     * confirmed.
     */
    scac?: string;
  };

  export const generateDeliveryWindowOptionsRequestSchema: Schema<GenerateDeliveryWindowOptionsRequest> =
    s.lazySchema(() =>
      s.object<GenerateDeliveryWindowOptionsRequest>({
        planId: s.string(),
        shipmentId: s.string(),
        scac: s.optional(s.string().check(s.minLength(2), s.maxLength(38), s.pattern("^[A-Za-z0-9]{2,38}$"))),
      }),
    );

  export class GenerateDeliveryWindowOptionsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<GenerateDeliveryWindowOptionsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type GeneratePackingOptionsRequest = {
    /** Identifier of an inbound plan. */
    planId: string;
  };

  export class GeneratePackingOptionsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<GeneratePackingOptionsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type GeneratePlacementOptionsRequestParams = {
    /** Identifier of an inbound plan. */
    planId: string;
    body: GeneratePlacementOptionsRequest;
  };

  export class GeneratePlacementOptionsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<GeneratePlacementOptionsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type GenerateSelfShipAppointmentSlotsRequestParams = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** Identifier of a shipment. */
    shipmentId: string;
    body: GenerateSelfShipAppointmentSlotsRequest;
  };

  export class GenerateSelfShipAppointmentSlotsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<GenerateSelfShipAppointmentSlotsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type GenerateShipmentContentUpdatePreviewsRequestParams = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** Identifier of a shipment. */
    shipmentId: string;
    body: GenerateShipmentContentUpdatePreviewsRequest;
  };

  export class GenerateShipmentContentUpdatePreviewsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<GenerateShipmentContentUpdatePreviewsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type GenerateTransportationOptionsRequestParams = {
    /** Identifier of an inbound plan. */
    planId: string;
    body: GenerateTransportationOptionsRequest;
  };

  export class GenerateTransportationOptionsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<GenerateTransportationOptionsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type GetBillOfLadingRequest = {
    /** Identifier of a shipment. */
    shipmentId: string;
  };

  export class GetBillOfLadingError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBillOfLadingError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type GetDeliveryChallanDocumentRequest = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** Identifier of a shipment. */
    shipmentId: string;
  };

  export class GetDeliveryChallanDocumentError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDeliveryChallanDocumentError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type GetInboundOperationStatusRequest = {
    /** Unique identifier for the operation. */
    operationId: string;
  };

  export class GetInboundOperationStatusError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInboundOperationStatusError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type GetInboundPlanRequest = {
    /** Unique identifier of the inbound plan. */
    planId: string;
  };

  export class GetInboundPlanError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInboundPlanError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type GetItemEligibilityPreviewRequest = {
    /** Walmart item identifier for which to retrieve an eligibility preview. */
    itemId: string;
    /** Program for which to evaluate item eligibility. */
    program: ProgramGetItemEligibilityPreview;
    /** Marketplace identifier to use when determining item eligibility. */
    marketplaceIds?: string;
  };

  export class GetItemEligibilityPreviewError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetItemEligibilityPreviewError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type GetLabelsRequest = {
    /** Identifier of a shipment. */
    shipmentId: string;
    /**
     * The page size/format to use for label printing (upstream `PageType`). Determines the physical
     * layout of the generated label file.
     */
    pageType: PageType;
    /**
     * The type of label to retrieve (upstream `LabelType`). `UNIQUE` is a carrier-assigned unique
     * shipping label (PARCEL shipments only); `BARCODE_2D` is a 2D barcode receiving/box label;
     * `PALLET` is a pallet receiving label (non-PARCEL modes only).
     */
    labelType: LabelType;
    /**
     * The page size for paginating through the total packages' labels. Maximum 1000 (upstream
     * `PageSize`, default 100).
     */
    pageSize?: number;
    /**
     * The zero-based page start index for paginating through the total packages' labels (upstream
     * `PageStartIndex`, default 0).
     */
    pageStartIndex?: number;
  };

  export const getLabelsRequestSchema: Schema<GetLabelsRequest> = s.lazySchema(() =>
    s.object<GetLabelsRequest>({
      shipmentId: s.string(),
      pageType: pageTypeSchema,
      labelType: labelTypeSchema,
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(1000))),
      pageStartIndex: s.optional(s.int().check(s.gte(0))),
    }),
  );

  export class GetLabelsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLabelsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type GetPrepInstructionsRequest = {
    /** The two-letter country code of the destination the item(s) will ship to. */
    shipToCountryCode: string;
    /** A list of seller SKUs to retrieve prep instructions for. */
    sellerSkuList?: string[];
    /** A list of ASINs to retrieve prep instructions for. */
    asinList?: string[];
  };

  export class GetPrepInstructionsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPrepInstructionsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type GetSelfShipAppointmentSlotsRequest = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** Identifier of a shipment. */
    shipmentId: string;
    /**
     * The number of self ship appointment slots to return in the response matching the given query.
     */
    pageSize?: number;
    /** A token to fetch a certain page when there are multiple pages worth of results. */
    paginationToken?: string;
  };

  export const getSelfShipAppointmentSlotsRequestSchema: Schema<GetSelfShipAppointmentSlotsRequest> =
    s.lazySchema(() =>
      s.object<GetSelfShipAppointmentSlotsRequest>({
        planId: s.string(),
        shipmentId: s.string(),
        pageSize: s.optional(s.int().check(s.gte(1), s.lte(30))),
        paginationToken: s.optional(s.string()),
      }),
    );

  export class GetSelfShipAppointmentSlotsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSelfShipAppointmentSlotsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type GetShipmentRequest = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** Identifier of a shipment. A shipment contains the boxes and units being inbounded. */
    shipmentId: string;
  };

  export class GetShipmentError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetShipmentError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type GetShipmentContentUpdatePreviewRequest = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** Identifier of a shipment. */
    shipmentId: string;
    /** Identifier of a content update preview. */
    contentUpdatePreviewId: string;
  };

  export class GetShipmentContentUpdatePreviewError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetShipmentContentUpdatePreviewError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type GetShipmentItemsRequest = {
    /** Which date field `dateRangeValue` filters on (upstream `dateRangeFilter`). */
    dateRangeFilter?: DateRangeFilter;
    /** ISO 8601 datetime paired with `dateRangeFilter` (upstream `dateRangeValue`). */
    dateRangeValue?: string;
    /** The number of items to return in the response matching the given query. @default 10 */
    pageSize?: number;
    /**
     * A token to fetch the next page of a previous `getShipmentItems` query. Pass the value of
     * `pagination.nextToken` from a previous response. Forwarded upstream as `nextToken` (already
     * lowerCamelCase on this op, unlike `getShipments`' `NextToken`).
     */
    paginationToken?: string;
  };

  export const getShipmentItemsRequestSchema: Schema<GetShipmentItemsRequest> = s.lazySchema(() =>
    s.object<GetShipmentItemsRequest>({
      dateRangeFilter: s.optional(s.lazy(() => dateRangeFilterSchema)),
      dateRangeValue: s.optional(s.string()),
      pageSize: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 10),
      paginationToken: s.optional(s.string()),
    }),
  );

  export class GetShipmentItemsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetShipmentItemsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type GetShipmentItemsByShipmentIdRequest = {
    /** Identifier of a confirmed shipment (shipmentRefId / externalReferenceId). */
    shipmentId: string;
    /** The number of items to return in the response matching the given query. @default 10 */
    pageSize?: number;
    /**
     * A token to fetch a certain page when there are multiple pages worth of results. Pass the
     * value of `pagination.nextToken` from a previous response to fetch the next page. Upstream
     * Inbound Order Workflow returns this cursor as `NextToken` in the response payload ; it is
     * mapped through unchanged into `pagination.nextToken` here -- the request-side parameter name
     * stays `paginationToken` for consistency with every other list operation in this API.
     */
    paginationToken?: string;
  };

  export const getShipmentItemsByShipmentIdRequestSchema: Schema<GetShipmentItemsByShipmentIdRequest> =
    s.lazySchema(() =>
      s.object<GetShipmentItemsByShipmentIdRequest>({
        shipmentId: s.string(),
        pageSize: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 10),
        paginationToken: s.optional(s.string()),
      }),
    );

  export class GetShipmentItemsByShipmentIdError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetShipmentItemsByShipmentIdError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type GetShipmentsRequest = {
    /** Determines which combination of filters below is required (upstream `QueryType`). */
    queryType: ShipmentsQueryType;
    /**
     * Shipment identifiers (external reference ids) to filter by. When `queryType=SHIPMENT`,
     * exactly one of `shipmentIdList`/`shipmentStatusList` is required -- never both, never neither
     * . Maximum 999 entries (upstream `ShipmentIdList`).
     */
    shipmentIdList?: string[];
    /**
     * Shipment statuses to filter by (upstream `ShipmentStatusList`; same vocabulary as
     * `getShipment`'s free-string `status` field, minus `UNCONFIRMED`, which upstream documents as
     * never applying to a confirmed shipment). When `queryType=SHIPMENT`, exactly one of
     * `shipmentIdList`/`shipmentStatusList` is required -- never both, never neither ; for
     * `queryType=DATE_RANGE` it remains an optional additional filter.
     */
    shipmentStatusList?: ShipmentStatus[];
    /**
     * Only return shipments last updated at or after this date, ISO 8601 datetime. Required when
     * `queryType=DATE_RANGE` (upstream `LastUpdatedAfter`).
     */
    lastUpdatedAfter?: string;
    /**
     * Only return shipments last updated at or before this date, ISO 8601 datetime. Optional when
     * `queryType=DATE_RANGE`, defaults to now (upstream `LastUpdatedBefore`).
     */
    lastUpdatedBefore?: string;
    /**
     * A token to fetch the next page of a previous `getShipments` query. Pass the value of
     * `pagination.nextToken` from a previous response. Required when `queryType=NEXT_TOKEN`.
     * Forwarded upstream as `NextToken`.
     */
    paginationToken?: string;
  };

  export const getShipmentsRequestSchema: Schema<GetShipmentsRequest> = s.lazySchema(() =>
    s.object<GetShipmentsRequest>({
      queryType: shipmentsQueryTypeSchema,
      shipmentIdList: s.optional(s.array(s.string()).check(s.maxLength(999))),
      shipmentStatusList: s.optional(s.array(s.lazy(() => shipmentStatusSchema))),
      lastUpdatedAfter: s.optional(s.string()),
      lastUpdatedBefore: s.optional(s.string()),
      paginationToken: s.optional(s.string()),
    }),
  );

  export class GetShipmentsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetShipmentsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ListDeliveryWindowOptionsRequest = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** The shipment to get delivery window options for. */
    shipmentId: string;
    /** The number of delivery window options to return in the response matching the given query. */
    pageSize?: number;
    /** A token to fetch a certain page when there are multiple pages worth of results. */
    paginationToken?: string;
  };

  export const listDeliveryWindowOptionsRequestSchema: Schema<ListDeliveryWindowOptionsRequest> =
    s.lazySchema(() =>
      s.object<ListDeliveryWindowOptionsRequest>({
        planId: s.string(),
        shipmentId: s.string(),
        pageSize: s.optional(s.int().check(s.gte(1), s.lte(30))),
        paginationToken: s.optional(s.string()),
      }),
    );

  export class ListDeliveryWindowOptionsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDeliveryWindowOptionsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ListInboundPlanBoxesRequest = {
    /** Unique identifier of the inbound plan. */
    planId: string;
    /** Maximum number of boxes to return in the response. */
    pageSize?: number;
    /**
     * Pagination token returned in a previous response. Specify this parameter to retrieve the next
     * page of results.
     */
    paginationToken?: string;
  };

  export const listInboundPlanBoxesRequestSchema: Schema<ListInboundPlanBoxesRequest> = s.lazySchema(() =>
    s.object<ListInboundPlanBoxesRequest>({
      planId: s.string(),
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(30))),
      paginationToken: s.optional(s.string()),
    }),
  );

  export class ListInboundPlanBoxesError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInboundPlanBoxesError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ListInboundPlanItemsRequest = {
    /** Unique identifier of the inbound plan. */
    planId: string;
    /** Maximum number of items to return in the response. */
    pageSize?: number;
    /**
     * Pagination token returned in a previous response. Specify this parameter to retrieve the next
     * page of results.
     */
    paginationToken?: string;
  };

  export const listInboundPlanItemsRequestSchema: Schema<ListInboundPlanItemsRequest> = s.lazySchema(() =>
    s.object<ListInboundPlanItemsRequest>({
      planId: s.string(),
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(30))),
      paginationToken: s.optional(s.string()),
    }),
  );

  export class ListInboundPlanItemsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInboundPlanItemsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ListInboundPlanPalletsRequest = {
    /** Unique identifier of the inbound plan. */
    planId: string;
    /** Maximum number of pallets to return in the response. */
    pageSize?: number;
    /**
     * Pagination token returned in a previous response. Specify this parameter to retrieve the next
     * page of results.
     */
    paginationToken?: string;
  };

  export const listInboundPlanPalletsRequestSchema: Schema<ListInboundPlanPalletsRequest> = s.lazySchema(() =>
    s.object<ListInboundPlanPalletsRequest>({
      planId: s.string(),
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(30))),
      paginationToken: s.optional(s.string()),
    }),
  );

  export class ListInboundPlanPalletsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInboundPlanPalletsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ListInboundPlansRequest = {
    /** Maximum number of inbound plans to return in the response. @default 10 */
    pageSize?: number;
    /**
     * Pagination token returned in a previous response. Specify this parameter to retrieve the next
     * page of results.
     */
    paginationToken?: string;
    /**
     * Filters results by inbound plan status. Supported values are `ACTIVE`, `VOIDED`, `SHIPPED`,
     * and `ERRORED`.
     */
    status?: string;
    /** Field used to sort the returned inbound plans. */
    sortBy?: string;
    /** Sort direction for the returned inbound plans. Supported values are `ASC` and `DESC`. */
    sortOrder?: string;
  };

  export const listInboundPlansRequestSchema: Schema<ListInboundPlansRequest> = s.lazySchema(() =>
    s.object<ListInboundPlansRequest>({
      pageSize: s.defaulted(s.int().check(s.gte(1), s.lte(30)), 10),
      paginationToken: s.optional(s.string().check(s.minLength(0), s.maxLength(1024))),
      status: s.optional(s.string()),
      sortBy: s.optional(s.string()),
      sortOrder: s.optional(s.string()),
    }),
  );

  export class ListInboundPlansError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInboundPlansError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ListItemComplianceDetailsRequest = {
    /** A list of merchant SKUs, a merchant-supplied identifier of a specific SKU. */
    mskus: string[];
    /**
     * The Walmart Marketplace ID. For a list of possible values, refer to [Marketplace
     * IDs](https://developer-docs.walmart.com/seller-api/docs/marketplace-ids).
     */
    marketplaceId: string;
  };

  export class ListItemComplianceDetailsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListItemComplianceDetailsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ListPackingGroupBoxesRequest = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** Identifier of a packing group. */
    packingGroupId: string;
    /** The number of packing group boxes to return in the response matching the given query. */
    pageSize?: number;
    /** A token to fetch a certain page when there are multiple pages worth of results. */
    paginationToken?: string;
  };

  export const listPackingGroupBoxesRequestSchema: Schema<ListPackingGroupBoxesRequest> = s.lazySchema(() =>
    s.object<ListPackingGroupBoxesRequest>({
      planId: s.string(),
      packingGroupId: s.string(),
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(30))),
      paginationToken: s.optional(s.string()),
    }),
  );

  export class ListPackingGroupBoxesError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPackingGroupBoxesError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ListPackingGroupItemsRequest = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** Identifier of a packing group. */
    packingGroupId: string;
    /** The number of packing group items to return in the response matching the given query. */
    pageSize?: number;
    /** A token to fetch a certain page when there are multiple pages worth of results. */
    paginationToken?: string;
  };

  export const listPackingGroupItemsRequestSchema: Schema<ListPackingGroupItemsRequest> = s.lazySchema(() =>
    s.object<ListPackingGroupItemsRequest>({
      planId: s.string(),
      packingGroupId: s.string(),
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(30))),
      paginationToken: s.optional(s.string()),
    }),
  );

  export class ListPackingGroupItemsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPackingGroupItemsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ListPackingOptionsRequest = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** The number of packing options to return in the response matching the given query. */
    pageSize?: number;
    /** A token to fetch a certain page when there are multiple pages worth of results. */
    paginationToken?: string;
  };

  export const listPackingOptionsRequestSchema: Schema<ListPackingOptionsRequest> = s.lazySchema(() =>
    s.object<ListPackingOptionsRequest>({
      planId: s.string(),
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(30))),
      paginationToken: s.optional(s.string()),
    }),
  );

  export class ListPackingOptionsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPackingOptionsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ListPlacementOptionsRequest = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** The number of placement options to return in the response matching the given query. */
    pageSize?: number;
    /** A token to fetch a certain page when there are multiple pages worth of results. */
    paginationToken?: string;
  };

  export const listPlacementOptionsRequestSchema: Schema<ListPlacementOptionsRequest> = s.lazySchema(() =>
    s.object<ListPlacementOptionsRequest>({
      planId: s.string(),
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(30))),
      paginationToken: s.optional(s.string()),
    }),
  );

  export class ListPlacementOptionsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPlacementOptionsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ListPrepDetailsRequest = {
    /**
     * The Walmart Marketplace ID. For a list of possible values, refer to [Marketplace
     * IDs](https://developer-docs.walmart.com/seller-api/docs/marketplace-ids).
     */
    marketplaceId: string;
    /** A list of merchant SKUs, a merchant-supplied identifier of a specific SKU. */
    mskus: string[];
  };

  export class ListPrepDetailsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPrepDetailsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ListShipmentBoxesRequest = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** Identifier of a shipment. A shipment contains the boxes and units being inbounded. */
    shipmentId: string;
    /** The number of boxes to return in the response matching the given query. */
    pageSize?: number;
    /** A token to fetch a certain page when there are multiple pages worth of results. */
    paginationToken?: string;
  };

  export const listShipmentBoxesRequestSchema: Schema<ListShipmentBoxesRequest> = s.lazySchema(() =>
    s.object<ListShipmentBoxesRequest>({
      planId: s.string(),
      shipmentId: s.string(),
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(30))),
      paginationToken: s.optional(s.string()),
    }),
  );

  export class ListShipmentBoxesError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListShipmentBoxesError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ListShipmentContentUpdatePreviewsRequest = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** Identifier of a shipment. */
    shipmentId: string;
    /** The number of content update previews to return. */
    pageSize?: number;
    /** A token to fetch a certain page when there are multiple pages worth of results. */
    paginationToken?: string;
  };

  export const listShipmentContentUpdatePreviewsRequestSchema: Schema<ListShipmentContentUpdatePreviewsRequest> =
    s.lazySchema(() =>
      s.object<ListShipmentContentUpdatePreviewsRequest>({
        planId: s.string(),
        shipmentId: s.string(),
        pageSize: s.optional(s.int().check(s.gte(1), s.lte(30))),
        paginationToken: s.optional(s.string()),
      }),
    );

  export class ListShipmentContentUpdatePreviewsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListShipmentContentUpdatePreviewsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ListShipmentItemsRequest = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** Identifier of a shipment. A shipment contains the boxes and units being inbounded. */
    shipmentId: string;
    /** The number of items to return in the response matching the given query. */
    pageSize?: number;
    /** A token to fetch a certain page when there are multiple pages worth of results. */
    paginationToken?: string;
  };

  export const listShipmentItemsRequestSchema: Schema<ListShipmentItemsRequest> = s.lazySchema(() =>
    s.object<ListShipmentItemsRequest>({
      planId: s.string(),
      shipmentId: s.string(),
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(30))),
      paginationToken: s.optional(s.string()),
    }),
  );

  export class ListShipmentItemsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListShipmentItemsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ListShipmentPalletsRequest = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** Identifier of a shipment. */
    shipmentId: string;
    /** The number of pallets to return in the response matching the given query. */
    pageSize?: number;
    /** A token to fetch a certain page when there are multiple pages worth of results. */
    paginationToken?: string;
  };

  export const listShipmentPalletsRequestSchema: Schema<ListShipmentPalletsRequest> = s.lazySchema(() =>
    s.object<ListShipmentPalletsRequest>({
      planId: s.string(),
      shipmentId: s.string(),
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(30))),
      paginationToken: s.optional(s.string()),
    }),
  );

  export class ListShipmentPalletsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListShipmentPalletsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ListTransportationOptionsRequest = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** The number of transportation options to return in the response matching the given query. */
    pageSize?: number;
    /** A token to fetch a certain page when there are multiple pages worth of results. */
    paginationToken?: string;
    /**
     * The placement option to get transportation options for. Either `placementOptionId` or
     * `shipmentId` must be specified.
     */
    placementOptionId?: string;
    /**
     * The shipment to get transportation options for. Either `placementOptionId` or `shipmentId`
     * must be specified.
     */
    shipmentId?: string;
  };

  export const listTransportationOptionsRequestSchema: Schema<ListTransportationOptionsRequest> =
    s.lazySchema(() =>
      s.object<ListTransportationOptionsRequest>({
        planId: s.string(),
        pageSize: s.optional(s.int().check(s.gte(1), s.lte(30))),
        paginationToken: s.optional(s.string()),
        placementOptionId: s.optional(s.string()),
        shipmentId: s.optional(s.string()),
      }),
    );

  export class ListTransportationOptionsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTransportationOptionsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type ScheduleSelfShipAppointmentRequestParams = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** Identifier of a shipment. */
    shipmentId: string;
    /** An identifier to a self-ship appointment slot. */
    slotId: string;
    body: ScheduleSelfShipAppointmentRequest;
  };

  export class ScheduleSelfShipAppointmentError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<ScheduleSelfShipAppointmentError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type SetPackingInformationRequestParams = {
    /** Identifier of an inbound plan. */
    planId: string;
    body: SetPackingInformationRequest;
  };

  export class SetPackingInformationError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetPackingInformationError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type SetPrepDetailsRequestParams = {
    body: SetPrepDetailsRequest;
  };

  export class SetPrepDetailsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetPrepDetailsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type UpdateInboundPlanNameRequestParams = {
    /** Unique identifier of the inbound plan. */
    planId: string;
    body: UpdateInboundPlanNameRequest;
  };

  export class UpdateInboundPlanNameError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateInboundPlanNameError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type UpdateItemComplianceDetailsRequestParams = {
    /**
     * The Walmart Marketplace ID. For a list of possible values, refer to [Marketplace
     * IDs](https://developer-docs.walmart.com/seller-api/docs/marketplace-ids).
     */
    marketplaceId: string;
    body: UpdateItemComplianceDetailsRequest;
  };

  export class UpdateItemComplianceDetailsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateItemComplianceDetailsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type UpdateShipmentNameRequestParams = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** Identifier of a shipment. */
    shipmentId: string;
    body: UpdateShipmentNameRequest;
  };

  export class UpdateShipmentNameError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateShipmentNameError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type UpdateShipmentSourceAddressRequestParams = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** Identifier of a shipment. */
    shipmentId: string;
    body: UpdateShipmentSourceAddressRequest;
  };

  export class UpdateShipmentSourceAddressError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateShipmentSourceAddressError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }

  export type UpdateShipmentTrackingDetailsRequestParams = {
    /** Identifier of an inbound plan. */
    planId: string;
    /** Identifier of a shipment. */
    shipmentId: string;
    body: UpdateShipmentTrackingDetailsRequest;
  };

  export class UpdateShipmentTrackingDetailsError extends ApiError {
    declare readonly payload:
      | Declared<"commonErrorListFulfillmentInboundPlans", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans2", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans3", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans4", CommonErrorListFulfillmentInboundPlans>
      | Declared<"commonErrorListFulfillmentInboundPlans5", CommonErrorListFulfillmentInboundPlans>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateShipmentTrackingDetailsError> = [
      {
        on: 400,
        kind: "commonErrorListFulfillmentInboundPlans",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 403,
        kind: "commonErrorListFulfillmentInboundPlans2",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 404,
        kind: "commonErrorListFulfillmentInboundPlans3",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 429,
        kind: "commonErrorListFulfillmentInboundPlans4",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
      {
        on: 500,
        kind: "commonErrorListFulfillmentInboundPlans5",
        decode: { kind: "json", schema: commonErrorListFulfillmentInboundPlansInternalSchema },
      },
    ];
  }
}
