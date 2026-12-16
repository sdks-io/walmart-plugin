namespace WalmartApIs.Requests.WfsInbound;

/// <summary>
/// The inputs of the GetInboundPlan operation.
/// </summary>
public sealed record GetInboundPlanRequest
{
    /// <summary>
    /// Unique identifier of the inbound plan.
    /// </summary>
    public required string PlanId { get; init; }
}
