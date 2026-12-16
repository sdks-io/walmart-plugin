namespace WalmartApIs.Requests.SupplySourceApi;

/// <summary>
/// The inputs of the GetSupplySource operation.
/// </summary>
public sealed record GetSupplySourceRequest
{
    /// <summary>
    /// The unique identifier of the supply source.
    /// </summary>
    public required string SupplySourceId { get; init; }
}
