namespace WalmartApIs.Requests.Orders;

/// <summary>
/// The inputs of the GetOrder operation.
/// </summary>
public sealed record GetOrderRequest
{
    /// <summary>
    /// Purchase order identifier assigned by Walmart.
    /// </summary>
    public required string PurchaseOrderId { get; init; }
}
