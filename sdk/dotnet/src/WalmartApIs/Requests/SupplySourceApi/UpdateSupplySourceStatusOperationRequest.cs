using System.ComponentModel.DataAnnotations;
using WalmartApIs.Models;

namespace WalmartApIs.Requests.SupplySourceApi;

/// <summary>
/// The inputs of the UpdateSupplySourceStatus operation.
/// </summary>
public sealed record UpdateSupplySourceStatusOperationRequest
{
    /// <summary>
    /// The unique identifier of the supply source.
    /// </summary>
    [MinLength(1)]
    public required string SupplySourceId { get; init; }

    public required UpdateSupplySourceStatusRequest Body { get; init; }
}
