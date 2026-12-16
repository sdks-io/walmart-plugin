using WalmartApIs.Models;

namespace WalmartApIs.Requests.FinalPayout;

/// <summary>
/// The inputs of the UpdateFinalPayoutCaseStatus operation.
/// </summary>
public sealed record UpdateFinalPayoutCaseStatusOperationRequest
{
    public required UpdateFinalPayoutCaseStatusRequest Body { get; init; }
}
