namespace WalmartApIs.Requests.Orders;

/// <summary>
/// The inputs of the GetOrderRegulatedInfo operation.
/// </summary>
public sealed record GetOrderRegulatedInfoRequest
{
    /// <summary>
    /// Purchase order identifier assigned by Walmart.
    /// </summary>
    public required string PurchaseOrderId { get; init; }
}
