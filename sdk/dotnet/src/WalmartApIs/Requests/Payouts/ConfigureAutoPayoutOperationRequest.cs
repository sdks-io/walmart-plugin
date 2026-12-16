using WalmartApIs.Models;

namespace WalmartApIs.Requests.Payouts;

/// <summary>
/// The inputs of the ConfigureAutoPayout operation.
/// </summary>
public sealed record ConfigureAutoPayoutOperationRequest
{
    public required ConfigureAutoPayoutRequest Body { get; init; }
}
