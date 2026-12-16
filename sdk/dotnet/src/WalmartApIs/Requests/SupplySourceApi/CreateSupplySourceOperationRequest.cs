using WalmartApIs.Models;

namespace WalmartApIs.Requests.SupplySourceApi;

/// <summary>
/// The inputs of the CreateSupplySource operation.
/// </summary>
public sealed record CreateSupplySourceOperationRequest
{
    public required CreateSupplySourceRequest Body { get; init; }
}
