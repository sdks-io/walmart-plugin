namespace WalmartApIs.Requests.Orders;

/// <summary>
/// The inputs of the GetOrderAddress operation.
/// </summary>
public sealed record GetOrderAddressRequest
{
    /// <summary>
    /// Purchase order identifier assigned by Walmart.
    /// </summary>
    public required string PurchaseOrderId { get; init; }
}
