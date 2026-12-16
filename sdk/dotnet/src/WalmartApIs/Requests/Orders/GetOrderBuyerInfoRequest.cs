namespace WalmartApIs.Requests.Orders;

/// <summary>
/// The inputs of the GetOrderBuyerInfo operation.
/// </summary>
public sealed record GetOrderBuyerInfoRequest
{
    /// <summary>
    /// Purchase order identifier assigned by Walmart.
    /// </summary>
    public required string PurchaseOrderId { get; init; }
}
