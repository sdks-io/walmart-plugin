namespace WalmartApIs.Requests.Orders;

/// <summary>
/// The inputs of the GetOrderItems operation.
/// </summary>
public sealed record GetOrderItemsRequest
{
    /// <summary>
    /// Purchase order identifier assigned by Walmart.
    /// </summary>
    public required string PurchaseOrderId { get; init; }
}
