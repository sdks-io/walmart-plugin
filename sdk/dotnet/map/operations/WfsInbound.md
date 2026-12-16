<!-- Generated file — do not edit; regenerated with the SDK. -->

# WfsInbound — operations

Accessor: `client.WfsInbound` · Source: `src/WalmartApIs/Api/WfsInbound.cs` · 52 operations

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### CancelInboundPlan

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CancelInboundPlan(CancelInboundPlanRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`
- **Returns**: `CancelInboundPlanResponse`
- **Result**: `Task<ApiResult<CancelInboundPlanResponse, CancelInboundPlanError>> CancelInboundPlanAsResult(CancelInboundPlanRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CancelInboundPlanError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CancelInboundPlanRequest` | `src/WalmartApIs/Requests/WfsInbound/CancelInboundPlanRequest.cs` |
| `CancelInboundPlanResponse` | `src/WalmartApIs/Models/CancelInboundPlanResponse.cs` |
| `CancelInboundPlanError` | `src/WalmartApIs/Errors/CancelInboundPlanError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### CancelSelfShipAppointment

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CancelSelfShipAppointment(CancelSelfShipAppointmentOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `ShipmentId`, `Body`
- **Returns**: `CancelSelfShipAppointmentResponse`
- **Result**: `Task<ApiResult<CancelSelfShipAppointmentResponse, CancelSelfShipAppointmentError>> CancelSelfShipAppointmentAsResult(CancelSelfShipAppointmentOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CancelSelfShipAppointmentError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CancelSelfShipAppointmentOperationRequest` | `src/WalmartApIs/Requests/WfsInbound/CancelSelfShipAppointmentOperationRequest.cs` |
| `CancelSelfShipAppointmentRequest` | `src/WalmartApIs/Models/CancelSelfShipAppointmentRequest.cs` |
| `CancelSelfShipAppointmentResponse` | `src/WalmartApIs/Models/CancelSelfShipAppointmentResponse.cs` |
| `CancelSelfShipAppointmentError` | `src/WalmartApIs/Errors/CancelSelfShipAppointmentError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ConfirmDeliveryWindowOptions

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ConfirmDeliveryWindowOptions(ConfirmDeliveryWindowOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `ShipmentId`, `DeliveryWindowOptionId`
- **Returns**: `ConfirmDeliveryWindowOptionsResponse`
- **Result**: `Task<ApiResult<ConfirmDeliveryWindowOptionsResponse, ConfirmDeliveryWindowOptionsError>> ConfirmDeliveryWindowOptionsAsResult(ConfirmDeliveryWindowOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ConfirmDeliveryWindowOptionsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ConfirmDeliveryWindowOptionsRequest` | `src/WalmartApIs/Requests/WfsInbound/ConfirmDeliveryWindowOptionsRequest.cs` |
| `ConfirmDeliveryWindowOptionsResponse` | `src/WalmartApIs/Models/ConfirmDeliveryWindowOptionsResponse.cs` |
| `ConfirmDeliveryWindowOptionsError` | `src/WalmartApIs/Errors/ConfirmDeliveryWindowOptionsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ConfirmPackingOption

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ConfirmPackingOption(ConfirmPackingOptionRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `PackingOptionId`
- **Returns**: `ConfirmPackingOptionResponse`
- **Result**: `Task<ApiResult<ConfirmPackingOptionResponse, ConfirmPackingOptionError>> ConfirmPackingOptionAsResult(ConfirmPackingOptionRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ConfirmPackingOptionError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ConfirmPackingOptionRequest` | `src/WalmartApIs/Requests/WfsInbound/ConfirmPackingOptionRequest.cs` |
| `ConfirmPackingOptionResponse` | `src/WalmartApIs/Models/ConfirmPackingOptionResponse.cs` |
| `ConfirmPackingOptionError` | `src/WalmartApIs/Errors/ConfirmPackingOptionError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ConfirmPlacementOption

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ConfirmPlacementOption(ConfirmPlacementOptionRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `PlacementOptionId`
- **Returns**: `ConfirmPlacementOptionResponse`
- **Result**: `Task<ApiResult<ConfirmPlacementOptionResponse, ConfirmPlacementOptionError>> ConfirmPlacementOptionAsResult(ConfirmPlacementOptionRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ConfirmPlacementOptionError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ConfirmPlacementOptionRequest` | `src/WalmartApIs/Requests/WfsInbound/ConfirmPlacementOptionRequest.cs` |
| `ConfirmPlacementOptionResponse` | `src/WalmartApIs/Models/ConfirmPlacementOptionResponse.cs` |
| `ConfirmPlacementOptionError` | `src/WalmartApIs/Errors/ConfirmPlacementOptionError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ConfirmShipmentContentUpdatePreview

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ConfirmShipmentContentUpdatePreview(ConfirmShipmentContentUpdatePreviewRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `ShipmentId`, `ContentUpdatePreviewId`
- **Returns**: `ConfirmShipmentContentUpdatePreviewResponse`
- **Result**: `Task<ApiResult<ConfirmShipmentContentUpdatePreviewResponse, ConfirmShipmentContentUpdatePreviewError>> ConfirmShipmentContentUpdatePreviewAsResult(ConfirmShipmentContentUpdatePreviewRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ConfirmShipmentContentUpdatePreviewError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ConfirmShipmentContentUpdatePreviewRequest` | `src/WalmartApIs/Requests/WfsInbound/ConfirmShipmentContentUpdatePreviewRequest.cs` |
| `ConfirmShipmentContentUpdatePreviewResponse` | `src/WalmartApIs/Models/ConfirmShipmentContentUpdatePreviewResponse.cs` |
| `ConfirmShipmentContentUpdatePreviewError` | `src/WalmartApIs/Errors/ConfirmShipmentContentUpdatePreviewError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ConfirmTransportationOptions

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ConfirmTransportationOptions(ConfirmTransportationOptionsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `Body`
- **Returns**: `ConfirmTransportationOptionsResponse`
- **Result**: `Task<ApiResult<ConfirmTransportationOptionsResponse, ConfirmTransportationOptionsError>> ConfirmTransportationOptionsAsResult(ConfirmTransportationOptionsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ConfirmTransportationOptionsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ConfirmTransportationOptionsOperationRequest` | `src/WalmartApIs/Requests/WfsInbound/ConfirmTransportationOptionsOperationRequest.cs` |
| `ConfirmTransportationOptionsRequest` | `src/WalmartApIs/Models/ConfirmTransportationOptionsRequest.cs` |
| `ConfirmTransportationOptionsResponse` | `src/WalmartApIs/Models/ConfirmTransportationOptionsResponse.cs` |
| `ConfirmTransportationOptionsError` | `src/WalmartApIs/Errors/ConfirmTransportationOptionsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### CreateInboundPlan

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CreateInboundPlan(CreateInboundPlanOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Body`
- **Returns**: `CreateInboundPlanResponse`
- **Result**: `Task<ApiResult<CreateInboundPlanResponse, CreateInboundPlanError>> CreateInboundPlanAsResult(CreateInboundPlanOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CreateInboundPlanError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CreateInboundPlanOperationRequest` | `src/WalmartApIs/Requests/WfsInbound/CreateInboundPlanOperationRequest.cs` |
| `CreateInboundPlanRequest` | `src/WalmartApIs/Models/CreateInboundPlanRequest.cs` |
| `CreateInboundPlanResponse` | `src/WalmartApIs/Models/CreateInboundPlanResponse.cs` |
| `CreateInboundPlanError` | `src/WalmartApIs/Errors/CreateInboundPlanError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### CreateMarketplaceItemLabels

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CreateMarketplaceItemLabels(CreateMarketplaceItemLabelsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Body`
- **Returns**: `CreateMarketplaceItemLabelsResponse`
- **Result**: `Task<ApiResult<CreateMarketplaceItemLabelsResponse, CreateMarketplaceItemLabelsError>> CreateMarketplaceItemLabelsAsResult(CreateMarketplaceItemLabelsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CreateMarketplaceItemLabelsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CreateMarketplaceItemLabelsOperationRequest` | `src/WalmartApIs/Requests/WfsInbound/CreateMarketplaceItemLabelsOperationRequest.cs` |
| `CreateMarketplaceItemLabelsRequest` | `src/WalmartApIs/Models/CreateMarketplaceItemLabelsRequest.cs` |
| `CreateMarketplaceItemLabelsResponse` | `src/WalmartApIs/Models/CreateMarketplaceItemLabelsResponse.cs` |
| `CreateMarketplaceItemLabelsError` | `src/WalmartApIs/Errors/CreateMarketplaceItemLabelsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### GenerateDeliveryWindowOptions

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GenerateDeliveryWindowOptions(GenerateDeliveryWindowOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `ShipmentId`
- **Query params (wire ← C#)**: `scac` ← `Scac`
- **Returns**: `GenerateDeliveryWindowOptionsResponse`
- **Result**: `Task<ApiResult<GenerateDeliveryWindowOptionsResponse, GenerateDeliveryWindowOptionsError>> GenerateDeliveryWindowOptionsAsResult(GenerateDeliveryWindowOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GenerateDeliveryWindowOptionsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GenerateDeliveryWindowOptionsRequest` | `src/WalmartApIs/Requests/WfsInbound/GenerateDeliveryWindowOptionsRequest.cs` |
| `GenerateDeliveryWindowOptionsResponse` | `src/WalmartApIs/Models/GenerateDeliveryWindowOptionsResponse.cs` |
| `GenerateDeliveryWindowOptionsError` | `src/WalmartApIs/Errors/GenerateDeliveryWindowOptionsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### GeneratePackingOptions

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GeneratePackingOptions(GeneratePackingOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`
- **Returns**: `GeneratePackingOptionsResponse`
- **Result**: `Task<ApiResult<GeneratePackingOptionsResponse, GeneratePackingOptionsError>> GeneratePackingOptionsAsResult(GeneratePackingOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GeneratePackingOptionsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GeneratePackingOptionsRequest` | `src/WalmartApIs/Requests/WfsInbound/GeneratePackingOptionsRequest.cs` |
| `GeneratePackingOptionsResponse` | `src/WalmartApIs/Models/GeneratePackingOptionsResponse.cs` |
| `GeneratePackingOptionsError` | `src/WalmartApIs/Errors/GeneratePackingOptionsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### GeneratePlacementOptions

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GeneratePlacementOptions(GeneratePlacementOptionsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `Body`
- **Returns**: `GeneratePlacementOptionsResponse`
- **Result**: `Task<ApiResult<GeneratePlacementOptionsResponse, GeneratePlacementOptionsError>> GeneratePlacementOptionsAsResult(GeneratePlacementOptionsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GeneratePlacementOptionsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GeneratePlacementOptionsOperationRequest` | `src/WalmartApIs/Requests/WfsInbound/GeneratePlacementOptionsOperationRequest.cs` |
| `GeneratePlacementOptionsRequest` | `src/WalmartApIs/Models/GeneratePlacementOptionsRequest.cs` |
| `GeneratePlacementOptionsResponse` | `src/WalmartApIs/Models/GeneratePlacementOptionsResponse.cs` |
| `GeneratePlacementOptionsError` | `src/WalmartApIs/Errors/GeneratePlacementOptionsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### GenerateSelfShipAppointmentSlots

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GenerateSelfShipAppointmentSlots(GenerateSelfShipAppointmentSlotsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `ShipmentId`, `Body`
- **Returns**: `GenerateSelfShipAppointmentSlotsResponse`
- **Result**: `Task<ApiResult<GenerateSelfShipAppointmentSlotsResponse, GenerateSelfShipAppointmentSlotsError>> GenerateSelfShipAppointmentSlotsAsResult(GenerateSelfShipAppointmentSlotsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GenerateSelfShipAppointmentSlotsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GenerateSelfShipAppointmentSlotsOperationRequest` | `src/WalmartApIs/Requests/WfsInbound/GenerateSelfShipAppointmentSlotsOperationRequest.cs` |
| `GenerateSelfShipAppointmentSlotsRequest` | `src/WalmartApIs/Models/GenerateSelfShipAppointmentSlotsRequest.cs` |
| `GenerateSelfShipAppointmentSlotsResponse` | `src/WalmartApIs/Models/GenerateSelfShipAppointmentSlotsResponse.cs` |
| `GenerateSelfShipAppointmentSlotsError` | `src/WalmartApIs/Errors/GenerateSelfShipAppointmentSlotsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### GenerateShipmentContentUpdatePreviews

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GenerateShipmentContentUpdatePreviews(GenerateShipmentContentUpdatePreviewsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `ShipmentId`, `Body`
- **Returns**: `GenerateShipmentContentUpdatePreviewsResponse`
- **Result**: `Task<ApiResult<GenerateShipmentContentUpdatePreviewsResponse, GenerateShipmentContentUpdatePreviewsError>> GenerateShipmentContentUpdatePreviewsAsResult(GenerateShipmentContentUpdatePreviewsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GenerateShipmentContentUpdatePreviewsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GenerateShipmentContentUpdatePreviewsOperationRequest` | `src/WalmartApIs/Requests/WfsInbound/GenerateShipmentContentUpdatePreviewsOperationRequest.cs` |
| `GenerateShipmentContentUpdatePreviewsRequest` | `src/WalmartApIs/Models/GenerateShipmentContentUpdatePreviewsRequest.cs` |
| `GenerateShipmentContentUpdatePreviewsResponse` | `src/WalmartApIs/Models/GenerateShipmentContentUpdatePreviewsResponse.cs` |
| `GenerateShipmentContentUpdatePreviewsError` | `src/WalmartApIs/Errors/GenerateShipmentContentUpdatePreviewsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### GenerateTransportationOptions

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GenerateTransportationOptions(GenerateTransportationOptionsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `Body`
- **Returns**: `GenerateTransportationOptionsResponse`
- **Result**: `Task<ApiResult<GenerateTransportationOptionsResponse, GenerateTransportationOptionsError>> GenerateTransportationOptionsAsResult(GenerateTransportationOptionsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GenerateTransportationOptionsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GenerateTransportationOptionsOperationRequest` | `src/WalmartApIs/Requests/WfsInbound/GenerateTransportationOptionsOperationRequest.cs` |
| `GenerateTransportationOptionsRequest` | `src/WalmartApIs/Models/GenerateTransportationOptionsRequest.cs` |
| `GenerateTransportationOptionsResponse` | `src/WalmartApIs/Models/GenerateTransportationOptionsResponse.cs` |
| `GenerateTransportationOptionsError` | `src/WalmartApIs/Errors/GenerateTransportationOptionsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### GetBillOfLading

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetBillOfLading(GetBillOfLadingRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `ShipmentId`
- **Returns**: `GetBillOfLadingResponse`
- **Result**: `Task<ApiResult<GetBillOfLadingResponse, GetBillOfLadingError>> GetBillOfLadingAsResult(GetBillOfLadingRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetBillOfLadingError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetBillOfLadingRequest` | `src/WalmartApIs/Requests/WfsInbound/GetBillOfLadingRequest.cs` |
| `GetBillOfLadingResponse` | `src/WalmartApIs/Models/GetBillOfLadingResponse.cs` |
| `GetBillOfLadingError` | `src/WalmartApIs/Errors/GetBillOfLadingError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### GetDeliveryChallanDocument

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetDeliveryChallanDocument(GetDeliveryChallanDocumentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `ShipmentId`
- **Returns**: `GetDeliveryChallanDocumentResponse`
- **Result**: `Task<ApiResult<GetDeliveryChallanDocumentResponse, GetDeliveryChallanDocumentError>> GetDeliveryChallanDocumentAsResult(GetDeliveryChallanDocumentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetDeliveryChallanDocumentError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetDeliveryChallanDocumentRequest` | `src/WalmartApIs/Requests/WfsInbound/GetDeliveryChallanDocumentRequest.cs` |
| `GetDeliveryChallanDocumentResponse` | `src/WalmartApIs/Models/GetDeliveryChallanDocumentResponse.cs` |
| `GetDeliveryChallanDocumentError` | `src/WalmartApIs/Errors/GetDeliveryChallanDocumentError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### GetInboundOperationStatus

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetInboundOperationStatus(GetInboundOperationStatusRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `OperationId`
- **Returns**: `CommonInboundOperationStatus`
- **Result**: `Task<ApiResult<CommonInboundOperationStatus, GetInboundOperationStatusError>> GetInboundOperationStatusAsResult(GetInboundOperationStatusRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetInboundOperationStatusError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetInboundOperationStatusRequest` | `src/WalmartApIs/Requests/WfsInbound/GetInboundOperationStatusRequest.cs` |
| `CommonInboundOperationStatus` | `src/WalmartApIs/Models/CommonInboundOperationStatus.cs` |
| `GetInboundOperationStatusError` | `src/WalmartApIs/Errors/GetInboundOperationStatusError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### GetInboundPlan

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetInboundPlan(GetInboundPlanRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`
- **Returns**: `InboundPlan`
- **Result**: `Task<ApiResult<InboundPlan, GetInboundPlanError>> GetInboundPlanAsResult(GetInboundPlanRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetInboundPlanError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetInboundPlanRequest` | `src/WalmartApIs/Requests/WfsInbound/GetInboundPlanRequest.cs` |
| `InboundPlan` | `src/WalmartApIs/Models/InboundPlan.cs` |
| `GetInboundPlanError` | `src/WalmartApIs/Errors/GetInboundPlanError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### GetItemEligibilityPreview

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetItemEligibilityPreview(GetItemEligibilityPreviewRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `ItemId`, `Program`
- **Query params (wire ← C#)**: `itemId` ← `ItemId`, `program` ← `Program`, `marketplaceIds` ← `MarketplaceIds`
- **Returns**: `GetItemEligibilityPreviewResponse`
- **Result**: `Task<ApiResult<GetItemEligibilityPreviewResponse, GetItemEligibilityPreviewError>> GetItemEligibilityPreviewAsResult(GetItemEligibilityPreviewRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetItemEligibilityPreviewError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetItemEligibilityPreviewRequest` | `src/WalmartApIs/Requests/WfsInbound/GetItemEligibilityPreviewRequest.cs` |
| `ProgramGetItemEligibilityPreview` | `src/WalmartApIs/Models/Enums/ProgramGetItemEligibilityPreview.cs` |
| `GetItemEligibilityPreviewResponse` | `src/WalmartApIs/Models/GetItemEligibilityPreviewResponse.cs` |
| `GetItemEligibilityPreviewError` | `src/WalmartApIs/Errors/GetItemEligibilityPreviewError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### GetLabels

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetLabels(GetLabelsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `ShipmentId`, `PageType`, `LabelType`
- **Query params (wire ← C#)**: `pageType` ← `PageType`, `labelType` ← `LabelType`, `pageSize` ← `PageSize`, `pageStartIndex` ← `PageStartIndex`
- **Returns**: `GetLabelsResponse`
- **Result**: `Task<ApiResult<GetLabelsResponse, GetLabelsError>> GetLabelsAsResult(GetLabelsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetLabelsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetLabelsRequest` | `src/WalmartApIs/Requests/WfsInbound/GetLabelsRequest.cs` |
| `PageType` | `src/WalmartApIs/Models/Enums/PageType.cs` |
| `LabelType` | `src/WalmartApIs/Models/Enums/LabelType.cs` |
| `GetLabelsResponse` | `src/WalmartApIs/Models/GetLabelsResponse.cs` |
| `GetLabelsError` | `src/WalmartApIs/Errors/GetLabelsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### GetPrepInstructions

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetPrepInstructions(GetPrepInstructionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `ShipToCountryCode`
- **Query params (wire ← C#)**: `shipToCountryCode` ← `ShipToCountryCode`, `sellerSkuList` ← `SellerSkuList`, `asinList` ← `AsinList`
- **Returns**: `GetPrepInstructionsResponse`
- **Result**: `Task<ApiResult<GetPrepInstructionsResponse, GetPrepInstructionsError>> GetPrepInstructionsAsResult(GetPrepInstructionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetPrepInstructionsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetPrepInstructionsRequest` | `src/WalmartApIs/Requests/WfsInbound/GetPrepInstructionsRequest.cs` |
| `GetPrepInstructionsResponse` | `src/WalmartApIs/Models/GetPrepInstructionsResponse.cs` |
| `GetPrepInstructionsError` | `src/WalmartApIs/Errors/GetPrepInstructionsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### GetSelfShipAppointmentSlots

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetSelfShipAppointmentSlots(GetSelfShipAppointmentSlotsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `ShipmentId`
- **Query params (wire ← C#)**: `pageSize` ← `PageSize`, `paginationToken` ← `PaginationToken`
- **Returns**: `GetSelfShipAppointmentSlotsResponse`
- **Result**: `Task<ApiResult<GetSelfShipAppointmentSlotsResponse, GetSelfShipAppointmentSlotsError>> GetSelfShipAppointmentSlotsAsResult(GetSelfShipAppointmentSlotsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetSelfShipAppointmentSlotsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetSelfShipAppointmentSlotsRequest` | `src/WalmartApIs/Requests/WfsInbound/GetSelfShipAppointmentSlotsRequest.cs` |
| `GetSelfShipAppointmentSlotsResponse` | `src/WalmartApIs/Models/GetSelfShipAppointmentSlotsResponse.cs` |
| `GetSelfShipAppointmentSlotsError` | `src/WalmartApIs/Errors/GetSelfShipAppointmentSlotsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### GetShipment

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetShipment(GetShipmentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `ShipmentId`
- **Returns**: `CommonShipment`
- **Result**: `Task<ApiResult<CommonShipment, GetShipmentError>> GetShipmentAsResult(GetShipmentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetShipmentError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetShipmentRequest` | `src/WalmartApIs/Requests/WfsInbound/GetShipmentRequest.cs` |
| `CommonShipment` | `src/WalmartApIs/Models/CommonShipment.cs` |
| `GetShipmentError` | `src/WalmartApIs/Errors/GetShipmentError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### GetShipmentContentUpdatePreview

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetShipmentContentUpdatePreview(GetShipmentContentUpdatePreviewRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `ShipmentId`, `ContentUpdatePreviewId`
- **Returns**: `CommonContentUpdatePreview`
- **Result**: `Task<ApiResult<CommonContentUpdatePreview, GetShipmentContentUpdatePreviewError>> GetShipmentContentUpdatePreviewAsResult(GetShipmentContentUpdatePreviewRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetShipmentContentUpdatePreviewError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetShipmentContentUpdatePreviewRequest` | `src/WalmartApIs/Requests/WfsInbound/GetShipmentContentUpdatePreviewRequest.cs` |
| `CommonContentUpdatePreview` | `src/WalmartApIs/Models/CommonContentUpdatePreview.cs` |
| `GetShipmentContentUpdatePreviewError` | `src/WalmartApIs/Errors/GetShipmentContentUpdatePreviewError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### GetShipmentItems

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetShipmentItems(GetShipmentItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Query params (wire ← C#)**: `dateRangeFilter` ← `DateRangeFilter`, `dateRangeValue` ← `DateRangeValue`, `pageSize` ← `PageSize`, `paginationToken` ← `PaginationToken`
- **Returns**: `GetShipmentItemsResponse`
- **Result**: `Task<ApiResult<GetShipmentItemsResponse, GetShipmentItemsError>> GetShipmentItemsAsResult(GetShipmentItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetShipmentItemsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetShipmentItemsRequest` | `src/WalmartApIs/Requests/WfsInbound/GetShipmentItemsRequest.cs` |
| `DateRangeFilter` | `src/WalmartApIs/Models/Enums/DateRangeFilter.cs` |
| `GetShipmentItemsResponse` | `src/WalmartApIs/Models/GetShipmentItemsResponse.cs` |
| `GetShipmentItemsError` | `src/WalmartApIs/Errors/GetShipmentItemsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### GetShipmentItemsByShipmentId

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetShipmentItemsByShipmentId(GetShipmentItemsByShipmentIdRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `ShipmentId`
- **Query params (wire ← C#)**: `pageSize` ← `PageSize`, `paginationToken` ← `PaginationToken`
- **Returns**: `GetShipmentItemsByShipmentIdResponse`
- **Result**: `Task<ApiResult<GetShipmentItemsByShipmentIdResponse, GetShipmentItemsByShipmentIdError>> GetShipmentItemsByShipmentIdAsResult(GetShipmentItemsByShipmentIdRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetShipmentItemsByShipmentIdError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetShipmentItemsByShipmentIdRequest` | `src/WalmartApIs/Requests/WfsInbound/GetShipmentItemsByShipmentIdRequest.cs` |
| `GetShipmentItemsByShipmentIdResponse` | `src/WalmartApIs/Models/GetShipmentItemsByShipmentIdResponse.cs` |
| `GetShipmentItemsByShipmentIdError` | `src/WalmartApIs/Errors/GetShipmentItemsByShipmentIdError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### GetShipments

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetShipments(GetShipmentsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `QueryType`
- **Query params (wire ← C#)**: `queryType` ← `QueryType`, `shipmentIdList` ← `ShipmentIdList` (comma-separated), `shipmentStatusList` ← `ShipmentStatusList` (comma-separated), `lastUpdatedAfter` ← `LastUpdatedAfter`, `lastUpdatedBefore` ← `LastUpdatedBefore`, `paginationToken` ← `PaginationToken`
- **Returns**: `GetShipmentsResponse`
- **Result**: `Task<ApiResult<GetShipmentsResponse, GetShipmentsError>> GetShipmentsAsResult(GetShipmentsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetShipmentsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetShipmentsRequest` | `src/WalmartApIs/Requests/WfsInbound/GetShipmentsRequest.cs` |
| `ShipmentsQueryType` | `src/WalmartApIs/Models/Enums/ShipmentsQueryType.cs` |
| `ShipmentStatus` | `src/WalmartApIs/Models/Enums/ShipmentStatus.cs` |
| `GetShipmentsResponse` | `src/WalmartApIs/Models/GetShipmentsResponse.cs` |
| `GetShipmentsError` | `src/WalmartApIs/Errors/GetShipmentsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ListDeliveryWindowOptions

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ListDeliveryWindowOptions(ListDeliveryWindowOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `ShipmentId`
- **Query params (wire ← C#)**: `pageSize` ← `PageSize`, `paginationToken` ← `PaginationToken`
- **Returns**: `ListDeliveryWindowOptionsResponse`
- **Result**: `Task<ApiResult<ListDeliveryWindowOptionsResponse, ListDeliveryWindowOptionsError>> ListDeliveryWindowOptionsAsResult(ListDeliveryWindowOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ListDeliveryWindowOptionsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ListDeliveryWindowOptionsRequest` | `src/WalmartApIs/Requests/WfsInbound/ListDeliveryWindowOptionsRequest.cs` |
| `ListDeliveryWindowOptionsResponse` | `src/WalmartApIs/Models/ListDeliveryWindowOptionsResponse.cs` |
| `ListDeliveryWindowOptionsError` | `src/WalmartApIs/Errors/ListDeliveryWindowOptionsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ListInboundPlanBoxes

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ListInboundPlanBoxes(ListInboundPlanBoxesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`
- **Query params (wire ← C#)**: `pageSize` ← `PageSize`, `paginationToken` ← `PaginationToken`
- **Returns**: `ListInboundPlanBoxesResponse`
- **Result**: `Task<ApiResult<ListInboundPlanBoxesResponse, ListInboundPlanBoxesError>> ListInboundPlanBoxesAsResult(ListInboundPlanBoxesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ListInboundPlanBoxesError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ListInboundPlanBoxesRequest` | `src/WalmartApIs/Requests/WfsInbound/ListInboundPlanBoxesRequest.cs` |
| `ListInboundPlanBoxesResponse` | `src/WalmartApIs/Models/ListInboundPlanBoxesResponse.cs` |
| `ListInboundPlanBoxesError` | `src/WalmartApIs/Errors/ListInboundPlanBoxesError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ListInboundPlanItems

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ListInboundPlanItems(ListInboundPlanItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`
- **Query params (wire ← C#)**: `pageSize` ← `PageSize`, `paginationToken` ← `PaginationToken`
- **Returns**: `ListInboundPlanItemsResponse`
- **Result**: `Task<ApiResult<ListInboundPlanItemsResponse, ListInboundPlanItemsError>> ListInboundPlanItemsAsResult(ListInboundPlanItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ListInboundPlanItemsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ListInboundPlanItemsRequest` | `src/WalmartApIs/Requests/WfsInbound/ListInboundPlanItemsRequest.cs` |
| `ListInboundPlanItemsResponse` | `src/WalmartApIs/Models/ListInboundPlanItemsResponse.cs` |
| `ListInboundPlanItemsError` | `src/WalmartApIs/Errors/ListInboundPlanItemsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ListInboundPlanPallets

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ListInboundPlanPallets(ListInboundPlanPalletsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`
- **Query params (wire ← C#)**: `pageSize` ← `PageSize`, `paginationToken` ← `PaginationToken`
- **Returns**: `ListInboundPlanPalletsResponse`
- **Result**: `Task<ApiResult<ListInboundPlanPalletsResponse, ListInboundPlanPalletsError>> ListInboundPlanPalletsAsResult(ListInboundPlanPalletsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ListInboundPlanPalletsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ListInboundPlanPalletsRequest` | `src/WalmartApIs/Requests/WfsInbound/ListInboundPlanPalletsRequest.cs` |
| `ListInboundPlanPalletsResponse` | `src/WalmartApIs/Models/ListInboundPlanPalletsResponse.cs` |
| `ListInboundPlanPalletsError` | `src/WalmartApIs/Errors/ListInboundPlanPalletsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ListInboundPlans

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ListInboundPlans(ListInboundPlansRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Query params (wire ← C#)**: `pageSize` ← `PageSize`, `paginationToken` ← `PaginationToken`, `status` ← `Status`, `sortBy` ← `SortBy`, `sortOrder` ← `SortOrder`
- **Returns**: `ListInboundPlansResponse`
- **Result**: `Task<ApiResult<ListInboundPlansResponse, ListInboundPlansError>> ListInboundPlansAsResult(ListInboundPlansRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ListInboundPlansError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ListInboundPlansRequest` | `src/WalmartApIs/Requests/WfsInbound/ListInboundPlansRequest.cs` |
| `ListInboundPlansResponse` | `src/WalmartApIs/Models/ListInboundPlansResponse.cs` |
| `ListInboundPlansError` | `src/WalmartApIs/Errors/ListInboundPlansError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ListItemComplianceDetails

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ListItemComplianceDetails(ListItemComplianceDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Mskus`, `MarketplaceId`
- **Query params (wire ← C#)**: `mskus` ← `Mskus`, `marketplaceId` ← `MarketplaceId`
- **Returns**: `ListItemComplianceDetailsResponse`
- **Result**: `Task<ApiResult<ListItemComplianceDetailsResponse, ListItemComplianceDetailsError>> ListItemComplianceDetailsAsResult(ListItemComplianceDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ListItemComplianceDetailsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ListItemComplianceDetailsRequest` | `src/WalmartApIs/Requests/WfsInbound/ListItemComplianceDetailsRequest.cs` |
| `ListItemComplianceDetailsResponse` | `src/WalmartApIs/Models/ListItemComplianceDetailsResponse.cs` |
| `ListItemComplianceDetailsError` | `src/WalmartApIs/Errors/ListItemComplianceDetailsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ListPackingGroupBoxes

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ListPackingGroupBoxes(ListPackingGroupBoxesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `PackingGroupId`
- **Query params (wire ← C#)**: `pageSize` ← `PageSize`, `paginationToken` ← `PaginationToken`
- **Returns**: `ListPackingGroupBoxesResponse`
- **Result**: `Task<ApiResult<ListPackingGroupBoxesResponse, ListPackingGroupBoxesError>> ListPackingGroupBoxesAsResult(ListPackingGroupBoxesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ListPackingGroupBoxesError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ListPackingGroupBoxesRequest` | `src/WalmartApIs/Requests/WfsInbound/ListPackingGroupBoxesRequest.cs` |
| `ListPackingGroupBoxesResponse` | `src/WalmartApIs/Models/ListPackingGroupBoxesResponse.cs` |
| `ListPackingGroupBoxesError` | `src/WalmartApIs/Errors/ListPackingGroupBoxesError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ListPackingGroupItems

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ListPackingGroupItems(ListPackingGroupItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `PackingGroupId`
- **Query params (wire ← C#)**: `pageSize` ← `PageSize`, `paginationToken` ← `PaginationToken`
- **Returns**: `ListPackingGroupItemsResponse`
- **Result**: `Task<ApiResult<ListPackingGroupItemsResponse, ListPackingGroupItemsError>> ListPackingGroupItemsAsResult(ListPackingGroupItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ListPackingGroupItemsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ListPackingGroupItemsRequest` | `src/WalmartApIs/Requests/WfsInbound/ListPackingGroupItemsRequest.cs` |
| `ListPackingGroupItemsResponse` | `src/WalmartApIs/Models/ListPackingGroupItemsResponse.cs` |
| `ListPackingGroupItemsError` | `src/WalmartApIs/Errors/ListPackingGroupItemsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ListPackingOptions

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ListPackingOptions(ListPackingOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`
- **Query params (wire ← C#)**: `pageSize` ← `PageSize`, `paginationToken` ← `PaginationToken`
- **Returns**: `ListPackingOptionsResponse`
- **Result**: `Task<ApiResult<ListPackingOptionsResponse, ListPackingOptionsError>> ListPackingOptionsAsResult(ListPackingOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ListPackingOptionsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ListPackingOptionsRequest` | `src/WalmartApIs/Requests/WfsInbound/ListPackingOptionsRequest.cs` |
| `ListPackingOptionsResponse` | `src/WalmartApIs/Models/ListPackingOptionsResponse.cs` |
| `ListPackingOptionsError` | `src/WalmartApIs/Errors/ListPackingOptionsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ListPlacementOptions

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ListPlacementOptions(ListPlacementOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`
- **Query params (wire ← C#)**: `pageSize` ← `PageSize`, `paginationToken` ← `PaginationToken`
- **Returns**: `ListPlacementOptionsResponse`
- **Result**: `Task<ApiResult<ListPlacementOptionsResponse, ListPlacementOptionsError>> ListPlacementOptionsAsResult(ListPlacementOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ListPlacementOptionsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ListPlacementOptionsRequest` | `src/WalmartApIs/Requests/WfsInbound/ListPlacementOptionsRequest.cs` |
| `ListPlacementOptionsResponse` | `src/WalmartApIs/Models/ListPlacementOptionsResponse.cs` |
| `ListPlacementOptionsError` | `src/WalmartApIs/Errors/ListPlacementOptionsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ListPrepDetails

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ListPrepDetails(ListPrepDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `MarketplaceId`, `Mskus`
- **Query params (wire ← C#)**: `marketplaceId` ← `MarketplaceId`, `mskus` ← `Mskus`
- **Returns**: `ListPrepDetailsResponse`
- **Result**: `Task<ApiResult<ListPrepDetailsResponse, ListPrepDetailsError>> ListPrepDetailsAsResult(ListPrepDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ListPrepDetailsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ListPrepDetailsRequest` | `src/WalmartApIs/Requests/WfsInbound/ListPrepDetailsRequest.cs` |
| `ListPrepDetailsResponse` | `src/WalmartApIs/Models/ListPrepDetailsResponse.cs` |
| `ListPrepDetailsError` | `src/WalmartApIs/Errors/ListPrepDetailsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ListShipmentBoxes

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ListShipmentBoxes(ListShipmentBoxesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `ShipmentId`
- **Query params (wire ← C#)**: `pageSize` ← `PageSize`, `paginationToken` ← `PaginationToken`
- **Returns**: `ListShipmentBoxesResponse`
- **Result**: `Task<ApiResult<ListShipmentBoxesResponse, ListShipmentBoxesError>> ListShipmentBoxesAsResult(ListShipmentBoxesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ListShipmentBoxesError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ListShipmentBoxesRequest` | `src/WalmartApIs/Requests/WfsInbound/ListShipmentBoxesRequest.cs` |
| `ListShipmentBoxesResponse` | `src/WalmartApIs/Models/ListShipmentBoxesResponse.cs` |
| `ListShipmentBoxesError` | `src/WalmartApIs/Errors/ListShipmentBoxesError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ListShipmentContentUpdatePreviews

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ListShipmentContentUpdatePreviews(ListShipmentContentUpdatePreviewsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `ShipmentId`
- **Query params (wire ← C#)**: `pageSize` ← `PageSize`, `paginationToken` ← `PaginationToken`
- **Returns**: `ListShipmentContentUpdatePreviewsResponse`
- **Result**: `Task<ApiResult<ListShipmentContentUpdatePreviewsResponse, ListShipmentContentUpdatePreviewsError>> ListShipmentContentUpdatePreviewsAsResult(ListShipmentContentUpdatePreviewsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ListShipmentContentUpdatePreviewsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ListShipmentContentUpdatePreviewsRequest` | `src/WalmartApIs/Requests/WfsInbound/ListShipmentContentUpdatePreviewsRequest.cs` |
| `ListShipmentContentUpdatePreviewsResponse` | `src/WalmartApIs/Models/ListShipmentContentUpdatePreviewsResponse.cs` |
| `ListShipmentContentUpdatePreviewsError` | `src/WalmartApIs/Errors/ListShipmentContentUpdatePreviewsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ListShipmentItems

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ListShipmentItems(ListShipmentItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `ShipmentId`
- **Query params (wire ← C#)**: `pageSize` ← `PageSize`, `paginationToken` ← `PaginationToken`
- **Returns**: `ListShipmentItemsResponse`
- **Result**: `Task<ApiResult<ListShipmentItemsResponse, ListShipmentItemsError>> ListShipmentItemsAsResult(ListShipmentItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ListShipmentItemsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ListShipmentItemsRequest` | `src/WalmartApIs/Requests/WfsInbound/ListShipmentItemsRequest.cs` |
| `ListShipmentItemsResponse` | `src/WalmartApIs/Models/ListShipmentItemsResponse.cs` |
| `ListShipmentItemsError` | `src/WalmartApIs/Errors/ListShipmentItemsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ListShipmentPallets

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ListShipmentPallets(ListShipmentPalletsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `ShipmentId`
- **Query params (wire ← C#)**: `pageSize` ← `PageSize`, `paginationToken` ← `PaginationToken`
- **Returns**: `ListShipmentPalletsResponse`
- **Result**: `Task<ApiResult<ListShipmentPalletsResponse, ListShipmentPalletsError>> ListShipmentPalletsAsResult(ListShipmentPalletsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ListShipmentPalletsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ListShipmentPalletsRequest` | `src/WalmartApIs/Requests/WfsInbound/ListShipmentPalletsRequest.cs` |
| `ListShipmentPalletsResponse` | `src/WalmartApIs/Models/ListShipmentPalletsResponse.cs` |
| `ListShipmentPalletsError` | `src/WalmartApIs/Errors/ListShipmentPalletsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ListTransportationOptions

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ListTransportationOptions(ListTransportationOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`
- **Query params (wire ← C#)**: `pageSize` ← `PageSize`, `paginationToken` ← `PaginationToken`, `placementOptionId` ← `PlacementOptionId`, `shipmentId` ← `ShipmentId`
- **Returns**: `ListTransportationOptionsResponse`
- **Result**: `Task<ApiResult<ListTransportationOptionsResponse, ListTransportationOptionsError>> ListTransportationOptionsAsResult(ListTransportationOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ListTransportationOptionsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ListTransportationOptionsRequest` | `src/WalmartApIs/Requests/WfsInbound/ListTransportationOptionsRequest.cs` |
| `ListTransportationOptionsResponse` | `src/WalmartApIs/Models/ListTransportationOptionsResponse.cs` |
| `ListTransportationOptionsError` | `src/WalmartApIs/Errors/ListTransportationOptionsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### ScheduleSelfShipAppointment

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ScheduleSelfShipAppointment(ScheduleSelfShipAppointmentOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `ShipmentId`, `SlotId`, `Body`
- **Returns**: `ScheduleSelfShipAppointmentResponse`
- **Result**: `Task<ApiResult<ScheduleSelfShipAppointmentResponse, ScheduleSelfShipAppointmentError>> ScheduleSelfShipAppointmentAsResult(ScheduleSelfShipAppointmentOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ScheduleSelfShipAppointmentError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ScheduleSelfShipAppointmentOperationRequest` | `src/WalmartApIs/Requests/WfsInbound/ScheduleSelfShipAppointmentOperationRequest.cs` |
| `ScheduleSelfShipAppointmentRequest` | `src/WalmartApIs/Models/ScheduleSelfShipAppointmentRequest.cs` |
| `ScheduleSelfShipAppointmentResponse` | `src/WalmartApIs/Models/ScheduleSelfShipAppointmentResponse.cs` |
| `ScheduleSelfShipAppointmentError` | `src/WalmartApIs/Errors/ScheduleSelfShipAppointmentError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### SetPackingInformation

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `SetPackingInformation(SetPackingInformationOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `Body`
- **Returns**: `SetPackingInformationResponse`
- **Result**: `Task<ApiResult<SetPackingInformationResponse, SetPackingInformationError>> SetPackingInformationAsResult(SetPackingInformationOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<SetPackingInformationError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `SetPackingInformationOperationRequest` | `src/WalmartApIs/Requests/WfsInbound/SetPackingInformationOperationRequest.cs` |
| `SetPackingInformationRequest` | `src/WalmartApIs/Models/SetPackingInformationRequest.cs` |
| `SetPackingInformationResponse` | `src/WalmartApIs/Models/SetPackingInformationResponse.cs` |
| `SetPackingInformationError` | `src/WalmartApIs/Errors/SetPackingInformationError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### SetPrepDetails

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `SetPrepDetails(SetPrepDetailsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Body`
- **Returns**: `SetPrepDetailsResponse`
- **Result**: `Task<ApiResult<SetPrepDetailsResponse, SetPrepDetailsError>> SetPrepDetailsAsResult(SetPrepDetailsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<SetPrepDetailsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `SetPrepDetailsOperationRequest` | `src/WalmartApIs/Requests/WfsInbound/SetPrepDetailsOperationRequest.cs` |
| `SetPrepDetailsRequest` | `src/WalmartApIs/Models/SetPrepDetailsRequest.cs` |
| `SetPrepDetailsResponse` | `src/WalmartApIs/Models/SetPrepDetailsResponse.cs` |
| `SetPrepDetailsError` | `src/WalmartApIs/Errors/SetPrepDetailsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### UpdateInboundPlanName

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `UpdateInboundPlanName(UpdateInboundPlanNameOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `Body`
- **Returns**: `void` (Task)
- **Result**: `Task<ApiResult<VoidResponse, UpdateInboundPlanNameError>> UpdateInboundPlanNameAsResult(UpdateInboundPlanNameOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<UpdateInboundPlanNameError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `UpdateInboundPlanNameOperationRequest` | `src/WalmartApIs/Requests/WfsInbound/UpdateInboundPlanNameOperationRequest.cs` |
| `UpdateInboundPlanNameRequest` | `src/WalmartApIs/Models/UpdateInboundPlanNameRequest.cs` |
| `UpdateInboundPlanNameError` | `src/WalmartApIs/Errors/UpdateInboundPlanNameError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### UpdateItemComplianceDetails

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `UpdateItemComplianceDetails(UpdateItemComplianceDetailsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `MarketplaceId`, `Body`
- **Query params (wire ← C#)**: `marketplaceId` ← `MarketplaceId`
- **Returns**: `UpdateItemComplianceDetailsResponse`
- **Result**: `Task<ApiResult<UpdateItemComplianceDetailsResponse, UpdateItemComplianceDetailsError>> UpdateItemComplianceDetailsAsResult(UpdateItemComplianceDetailsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<UpdateItemComplianceDetailsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `UpdateItemComplianceDetailsOperationRequest` | `src/WalmartApIs/Requests/WfsInbound/UpdateItemComplianceDetailsOperationRequest.cs` |
| `UpdateItemComplianceDetailsRequest` | `src/WalmartApIs/Models/UpdateItemComplianceDetailsRequest.cs` |
| `UpdateItemComplianceDetailsResponse` | `src/WalmartApIs/Models/UpdateItemComplianceDetailsResponse.cs` |
| `UpdateItemComplianceDetailsError` | `src/WalmartApIs/Errors/UpdateItemComplianceDetailsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### UpdateShipmentName

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `UpdateShipmentName(UpdateShipmentNameOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `ShipmentId`, `Body`
- **Returns**: `void` (Task)
- **Result**: `Task<ApiResult<VoidResponse, UpdateShipmentNameError>> UpdateShipmentNameAsResult(UpdateShipmentNameOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<UpdateShipmentNameError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `UpdateShipmentNameOperationRequest` | `src/WalmartApIs/Requests/WfsInbound/UpdateShipmentNameOperationRequest.cs` |
| `UpdateShipmentNameRequest` | `src/WalmartApIs/Models/UpdateShipmentNameRequest.cs` |
| `UpdateShipmentNameError` | `src/WalmartApIs/Errors/UpdateShipmentNameError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### UpdateShipmentSourceAddress

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `UpdateShipmentSourceAddress(UpdateShipmentSourceAddressOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `ShipmentId`, `Body`
- **Returns**: `UpdateShipmentSourceAddressResponse`
- **Result**: `Task<ApiResult<UpdateShipmentSourceAddressResponse, UpdateShipmentSourceAddressError>> UpdateShipmentSourceAddressAsResult(UpdateShipmentSourceAddressOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<UpdateShipmentSourceAddressError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `UpdateShipmentSourceAddressOperationRequest` | `src/WalmartApIs/Requests/WfsInbound/UpdateShipmentSourceAddressOperationRequest.cs` |
| `UpdateShipmentSourceAddressRequest` | `src/WalmartApIs/Models/UpdateShipmentSourceAddressRequest.cs` |
| `UpdateShipmentSourceAddressResponse` | `src/WalmartApIs/Models/UpdateShipmentSourceAddressResponse.cs` |
| `UpdateShipmentSourceAddressError` | `src/WalmartApIs/Errors/UpdateShipmentSourceAddressError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

### UpdateShipmentTrackingDetails

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `UpdateShipmentTrackingDetails(UpdateShipmentTrackingDetailsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PlanId`, `ShipmentId`, `Body`
- **Returns**: `UpdateShipmentTrackingDetailsResponse`
- **Result**: `Task<ApiResult<UpdateShipmentTrackingDetailsResponse, UpdateShipmentTrackingDetailsError>> UpdateShipmentTrackingDetailsAsResult(UpdateShipmentTrackingDetailsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<UpdateShipmentTrackingDetailsError>` — **Case A (typed)**
- **Error accessors**: `TryGetCommonErrorListFulfillmentInboundPlans([NotNullWhen(true)] out CommonErrorListFulfillmentInboundPlans? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `UpdateShipmentTrackingDetailsOperationRequest` | `src/WalmartApIs/Requests/WfsInbound/UpdateShipmentTrackingDetailsOperationRequest.cs` |
| `UpdateShipmentTrackingDetailsRequest` | `src/WalmartApIs/Models/UpdateShipmentTrackingDetailsRequest.cs` |
| `UpdateShipmentTrackingDetailsResponse` | `src/WalmartApIs/Models/UpdateShipmentTrackingDetailsResponse.cs` |
| `UpdateShipmentTrackingDetailsError` | `src/WalmartApIs/Errors/UpdateShipmentTrackingDetailsError.cs` |
| `CommonErrorListFulfillmentInboundPlans` | `src/WalmartApIs/Models/CommonErrorListFulfillmentInboundPlans.cs` |

