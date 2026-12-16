<!-- Generated file — do not edit; regenerated with the SDK. -->

# Orders — operations

Accessor: `client.Orders` · Source: `src/WalmartApIs/Api/Orders.cs` · 14 operations

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### AcknowledgeOrder

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `AcknowledgeOrder(AcknowledgeOrderOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PurchaseOrderId`, `Body`
- **Returns**: `AcknowledgeOrderResponse`
- **Result**: `Task<ApiResult<AcknowledgeOrderResponse, AcknowledgeOrderError>> AcknowledgeOrderAsResult(AcknowledgeOrderOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<AcknowledgeOrderError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `AcknowledgeOrderOperationRequest` | `src/WalmartApIs/Requests/Orders/AcknowledgeOrderOperationRequest.cs` |
| `AcknowledgeOrderRequest` | `src/WalmartApIs/Models/AcknowledgeOrderRequest.cs` |
| `AcknowledgeOrderResponse` | `src/WalmartApIs/Models/AcknowledgeOrderResponse.cs` |
| `AcknowledgeOrderError` | `src/WalmartApIs/Errors/AcknowledgeOrderError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### CancelOrderLines

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CancelOrderLines(CancelOrderLinesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PurchaseOrderId`, `Body`
- **Returns**: `CancelOrderLinesResponse`
- **Result**: `Task<ApiResult<CancelOrderLinesResponse, CancelOrderLinesError>> CancelOrderLinesAsResult(CancelOrderLinesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CancelOrderLinesError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500, 503] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CancelOrderLinesOperationRequest` | `src/WalmartApIs/Requests/Orders/CancelOrderLinesOperationRequest.cs` |
| `CancelOrderLinesRequest` | `src/WalmartApIs/Models/CancelOrderLinesRequest.cs` |
| `CancelOrderLinesResponse` | `src/WalmartApIs/Models/CancelOrderLinesResponse.cs` |
| `CancelOrderLinesError` | `src/WalmartApIs/Errors/CancelOrderLinesError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### DeliverOrderLines

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `DeliverOrderLines(DeliverOrderLinesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PurchaseOrderId`, `Body`
- **Returns**: `DeliverOrderLinesResponse`
- **Result**: `Task<ApiResult<DeliverOrderLinesResponse, DeliverOrderLinesError>> DeliverOrderLinesAsResult(DeliverOrderLinesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<DeliverOrderLinesError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500, 503] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `DeliverOrderLinesOperationRequest` | `src/WalmartApIs/Requests/Orders/DeliverOrderLinesOperationRequest.cs` |
| `DeliverOrderLinesRequest` | `src/WalmartApIs/Models/DeliverOrderLinesRequest.cs` |
| `DeliverOrderLinesResponse` | `src/WalmartApIs/Models/DeliverOrderLinesResponse.cs` |
| `DeliverOrderLinesError` | `src/WalmartApIs/Errors/DeliverOrderLinesError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetOrder

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetOrder(GetOrderRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PurchaseOrderId`
- **Returns**: `GetOrderResponse`
- **Result**: `Task<ApiResult<GetOrderResponse, GetOrderError>> GetOrderAsResult(GetOrderRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetOrderError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetOrderRequest` | `src/WalmartApIs/Requests/Orders/GetOrderRequest.cs` |
| `GetOrderResponse` | `src/WalmartApIs/Models/GetOrderResponse.cs` |
| `GetOrderError` | `src/WalmartApIs/Errors/GetOrderError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetOrderAddress

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetOrderAddress(GetOrderAddressRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PurchaseOrderId`
- **Returns**: `GetOrderAddressResponse`
- **Result**: `Task<ApiResult<GetOrderAddressResponse, GetOrderAddressError>> GetOrderAddressAsResult(GetOrderAddressRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetOrderAddressError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500, 503] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetOrderAddressRequest` | `src/WalmartApIs/Requests/Orders/GetOrderAddressRequest.cs` |
| `GetOrderAddressResponse` | `src/WalmartApIs/Models/GetOrderAddressResponse.cs` |
| `GetOrderAddressError` | `src/WalmartApIs/Errors/GetOrderAddressError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetOrderBuyerInfo

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetOrderBuyerInfo(GetOrderBuyerInfoRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PurchaseOrderId`
- **Returns**: `GetOrderBuyerInfoResponse`
- **Result**: `Task<ApiResult<GetOrderBuyerInfoResponse, GetOrderBuyerInfoError>> GetOrderBuyerInfoAsResult(GetOrderBuyerInfoRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetOrderBuyerInfoError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500, 503] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetOrderBuyerInfoRequest` | `src/WalmartApIs/Requests/Orders/GetOrderBuyerInfoRequest.cs` |
| `GetOrderBuyerInfoResponse` | `src/WalmartApIs/Models/GetOrderBuyerInfoResponse.cs` |
| `GetOrderBuyerInfoError` | `src/WalmartApIs/Errors/GetOrderBuyerInfoError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetOrderItems

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetOrderItems(GetOrderItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PurchaseOrderId`
- **Returns**: `GetOrderItemsResponse`
- **Result**: `Task<ApiResult<GetOrderItemsResponse, GetOrderItemsError>> GetOrderItemsAsResult(GetOrderItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetOrderItemsError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500, 503] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetOrderItemsRequest` | `src/WalmartApIs/Requests/Orders/GetOrderItemsRequest.cs` |
| `GetOrderItemsResponse` | `src/WalmartApIs/Models/GetOrderItemsResponse.cs` |
| `GetOrderItemsError` | `src/WalmartApIs/Errors/GetOrderItemsError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetOrderRegulatedInfo

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetOrderRegulatedInfo(GetOrderRegulatedInfoRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PurchaseOrderId`
- **Returns**: `GetOrderRegulatedInfoResponse`
- **Result**: `Task<ApiResult<GetOrderRegulatedInfoResponse, GetOrderRegulatedInfoError>> GetOrderRegulatedInfoAsResult(GetOrderRegulatedInfoRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetOrderRegulatedInfoError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetOrderRegulatedInfoRequest` | `src/WalmartApIs/Requests/Orders/GetOrderRegulatedInfoRequest.cs` |
| `GetOrderRegulatedInfoResponse` | `src/WalmartApIs/Models/GetOrderRegulatedInfoResponse.cs` |
| `GetOrderRegulatedInfoError` | `src/WalmartApIs/Errors/GetOrderRegulatedInfoError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetOrders

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetOrders(GetOrdersRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Query params (wire ← C#)**: `createdAfter` ← `CreatedAfter`, `createdBefore` ← `CreatedBefore`, `lastUpdatedAfter` ← `LastUpdatedAfter`, `orderStatuses` ← `OrderStatuses` (comma-separated), `fulfillmentTypes` ← `FulfillmentTypes` (comma-separated), `pageSize` ← `PageSize`, `nextToken` ← `NextToken`
- **Returns**: `GetOrdersResponse`
- **Result**: `Task<ApiResult<GetOrdersResponse, GetOrdersError>> GetOrdersAsResult(GetOrdersRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetOrdersError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetOrdersRequest` | `src/WalmartApIs/Requests/Orders/GetOrdersRequest.cs` |
| `OrderStatusGetOrders` | `src/WalmartApIs/Models/Enums/OrderStatusGetOrders.cs` |
| `FulfillmentTypeGetOrders` | `src/WalmartApIs/Models/Enums/FulfillmentTypeGetOrders.cs` |
| `GetOrdersResponse` | `src/WalmartApIs/Models/GetOrdersResponse.cs` |
| `GetOrdersError` | `src/WalmartApIs/Errors/GetOrdersError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### RefundOrderLines

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `RefundOrderLines(RefundOrderLinesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PurchaseOrderId`, `Body`
- **Returns**: `RefundOrderLinesResponse`
- **Result**: `Task<ApiResult<RefundOrderLinesResponse, RefundOrderLinesError>> RefundOrderLinesAsResult(RefundOrderLinesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<RefundOrderLinesError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500, 503] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `RefundOrderLinesOperationRequest` | `src/WalmartApIs/Requests/Orders/RefundOrderLinesOperationRequest.cs` |
| `RefundOrderLinesRequest` | `src/WalmartApIs/Models/RefundOrderLinesRequest.cs` |
| `RefundOrderLinesResponse` | `src/WalmartApIs/Models/RefundOrderLinesResponse.cs` |
| `RefundOrderLinesError` | `src/WalmartApIs/Errors/RefundOrderLinesError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### ShipOrderLines

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ShipOrderLines(ShipOrderLinesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PurchaseOrderId`, `Body`
- **Returns**: `ShipOrderLinesResponse`
- **Result**: `Task<ApiResult<ShipOrderLinesResponse, ShipOrderLinesError>> ShipOrderLinesAsResult(ShipOrderLinesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ShipOrderLinesError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ShipOrderLinesOperationRequest` | `src/WalmartApIs/Requests/Orders/ShipOrderLinesOperationRequest.cs` |
| `ShipOrderLinesRequest` | `src/WalmartApIs/Models/ShipOrderLinesRequest.cs` |
| `ShipOrderLinesResponse` | `src/WalmartApIs/Models/ShipOrderLinesResponse.cs` |
| `ShipOrderLinesError` | `src/WalmartApIs/Errors/ShipOrderLinesError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### ShipOrderMultiPackage

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ShipOrderMultiPackage(ShipOrderMultiPackageRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PurchaseOrderId`, `Body`
- **Returns**: `MultiPackageShipResponse`
- **Result**: `Task<ApiResult<MultiPackageShipResponse, ShipOrderMultiPackageError>> ShipOrderMultiPackageAsResult(ShipOrderMultiPackageRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ShipOrderMultiPackageError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500, 503] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ShipOrderMultiPackageRequest` | `src/WalmartApIs/Requests/Orders/ShipOrderMultiPackageRequest.cs` |
| `MultiPackageShipRequest` | `src/WalmartApIs/Models/MultiPackageShipRequest.cs` |
| `MultiPackageShipResponse` | `src/WalmartApIs/Models/MultiPackageShipResponse.cs` |
| `ShipOrderMultiPackageError` | `src/WalmartApIs/Errors/ShipOrderMultiPackageError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### UpdateShipmentStatus

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `UpdateShipmentStatus(UpdateShipmentStatusOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PurchaseOrderId`, `Body`
- **Returns**: `UpdateShipmentStatusResponse`
- **Result**: `Task<ApiResult<UpdateShipmentStatusResponse, UpdateShipmentStatusError>> UpdateShipmentStatusAsResult(UpdateShipmentStatusOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<UpdateShipmentStatusError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500, 503] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `UpdateShipmentStatusOperationRequest` | `src/WalmartApIs/Requests/Orders/UpdateShipmentStatusOperationRequest.cs` |
| `UpdateShipmentStatusRequest` | `src/WalmartApIs/Models/UpdateShipmentStatusRequest.cs` |
| `UpdateShipmentStatusResponse` | `src/WalmartApIs/Models/UpdateShipmentStatusResponse.cs` |
| `UpdateShipmentStatusError` | `src/WalmartApIs/Errors/UpdateShipmentStatusError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### UpdateVerificationStatus

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `UpdateVerificationStatus(UpdateVerificationStatusOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PurchaseOrderId`, `Body`
- **Returns**: `UpdateVerificationStatusResponse`
- **Result**: `Task<ApiResult<UpdateVerificationStatusResponse, UpdateVerificationStatusError>> UpdateVerificationStatusAsResult(UpdateVerificationStatusOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<UpdateVerificationStatusError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500, 503] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `UpdateVerificationStatusOperationRequest` | `src/WalmartApIs/Requests/Orders/UpdateVerificationStatusOperationRequest.cs` |
| `UpdateVerificationStatusRequest` | `src/WalmartApIs/Models/UpdateVerificationStatusRequest.cs` |
| `UpdateVerificationStatusResponse` | `src/WalmartApIs/Models/UpdateVerificationStatusResponse.cs` |
| `UpdateVerificationStatusError` | `src/WalmartApIs/Errors/UpdateVerificationStatusError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

