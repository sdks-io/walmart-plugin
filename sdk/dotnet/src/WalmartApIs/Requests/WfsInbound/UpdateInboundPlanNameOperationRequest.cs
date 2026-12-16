using WalmartApIs.Models;

namespace WalmartApIs.Requests.WfsInbound;

/// <summary>
/// The inputs of the UpdateInboundPlanName operation.
/// </summary>
public sealed record UpdateInboundPlanNameOperationRequest
{
    /// <summary>
    /// Unique identifier of the inbound plan.
    /// </summary>
    public required string PlanId { get; init; }

    public required UpdateInboundPlanNameRequest Body { get; init; }
}
