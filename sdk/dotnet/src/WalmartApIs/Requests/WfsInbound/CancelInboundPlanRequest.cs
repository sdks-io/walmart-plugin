namespace WalmartApIs.Requests.WfsInbound;

/// <summary>
/// The inputs of the CancelInboundPlan operation.
/// </summary>
public sealed record CancelInboundPlanRequest
{
    /// <summary>
    /// Unique identifier of the inbound plan.
    /// </summary>
    public required string PlanId { get; init; }
}
