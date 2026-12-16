using WalmartApIs.Models;

namespace WalmartApIs.Requests.SupplySourceApi;

/// <summary>
/// The inputs of the UpdateSupplySource operation.
/// </summary>
public sealed record UpdateSupplySourceOperationRequest
{
    /// <summary>
    /// The unique identifier of the supply source to update.
    /// </summary>
    public required string SupplySourceId { get; init; }

    public required UpdateSupplySourceRequest Body { get; init; }
}
