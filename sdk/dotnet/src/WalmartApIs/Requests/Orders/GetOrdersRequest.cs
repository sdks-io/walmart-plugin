using System;
using System.Collections.Generic;
using WalmartApIs.Core.Validation.Attributes;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Requests.Orders;

/// <summary>
/// The inputs of the GetOrders operation.
/// </summary>
public sealed record GetOrdersRequest
{
    /// <summary>
    /// Filters orders created after the specified date and time (ISO 8601).
    /// This parameter is not currently supported. If provided, the API
    /// returns <c>400</c> with <c>FILTER_NOT_SUPPORTED</c>.
    /// </summary>
    public DateTimeOffset? CreatedAfter { get; init; }

    /// <summary>
    /// Filters orders created before the specified date and time (ISO 8601).
    /// This parameter is not currently supported. If provided, the API
    /// returns <c>400</c> with <c>FILTER_NOT_SUPPORTED</c>.
    /// </summary>
    public DateTimeOffset? CreatedBefore { get; init; }

    /// <summary>
    /// Filters orders updated after the specified date and time (ISO 8601).
    /// This parameter is not currently supported. If provided, the API
    /// returns <c>400</c> with <c>FILTER_NOT_SUPPORTED</c>.
    /// </summary>
    public DateTimeOffset? LastUpdatedAfter { get; init; }

    /// <summary>
    /// Filters orders by status. Only one status is supported per request.
    /// Providing multiple statuses returns <c>400</c> with <c>FILTER_NOT_SUPPORTED</c>.
    /// </summary>
    public IReadOnlyList<OrderStatusGetOrders>? OrderStatuses { get; init; }

    /// <summary>
    /// Filters orders by fulfillment type.
    /// Not currently supported: Providing this parameter returns <c>400</c> with <c>FILTER_NOT_SUPPORTED</c>
    /// </summary>
    public IReadOnlyList<FulfillmentTypeGetOrders>? FulfillmentTypes { get; init; }

    /// <summary>
    /// Maximum number of orders to return per page.
    /// </summary>
    [Minimum(1)]
    [Maximum(200)]
    public int PageSize { get; init; } = 100;

    /// <summary>
    /// Pagination token returned in <c>payload.nextToken</c> from the previous response. Use this token to retrieve the next page of orders.
    /// </summary>
    public string? NextToken { get; init; }
}
