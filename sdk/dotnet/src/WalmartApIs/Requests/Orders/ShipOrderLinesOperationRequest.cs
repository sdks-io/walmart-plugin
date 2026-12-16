using WalmartApIs.Models;

namespace WalmartApIs.Requests.Orders;

/// <summary>
/// The inputs of the ShipOrderLines operation.
/// </summary>
public sealed record ShipOrderLinesOperationRequest
{
    /// <summary>
    /// Purchase order identifier assigned by Walmart.
    /// </summary>
    public required string PurchaseOrderId { get; init; }

    public required ShipOrderLinesRequest Body { get; init; }
}
