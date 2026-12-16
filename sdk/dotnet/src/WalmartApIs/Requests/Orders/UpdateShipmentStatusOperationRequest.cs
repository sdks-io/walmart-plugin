using WalmartApIs.Models;

namespace WalmartApIs.Requests.Orders;

/// <summary>
/// The inputs of the UpdateShipmentStatus operation.
/// </summary>
public sealed record UpdateShipmentStatusOperationRequest
{
    /// <summary>
    /// Purchase order identifier assigned by Walmart.
    /// </summary>
    public required string PurchaseOrderId { get; init; }

    public required UpdateShipmentStatusRequest Body { get; init; }
}
