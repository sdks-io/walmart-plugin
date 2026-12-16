using WalmartApIs.Models;

namespace WalmartApIs.Requests.Orders;

/// <summary>
/// The inputs of the ShipOrderMultiPackage operation.
/// </summary>
public sealed record ShipOrderMultiPackageRequest
{
    /// <summary>
    /// Purchase order identifier assigned by Walmart.
    /// </summary>
    public required string PurchaseOrderId { get; init; }

    public required MultiPackageShipRequest Body { get; init; }
}
