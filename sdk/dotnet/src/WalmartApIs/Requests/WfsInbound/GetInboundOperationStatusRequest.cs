namespace WalmartApIs.Requests.WfsInbound;

/// <summary>
/// The inputs of the GetInboundOperationStatus operation.
/// </summary>
public sealed record GetInboundOperationStatusRequest
{
    /// <summary>
    /// Unique identifier for the operation.
    /// </summary>
    public required string OperationId { get; init; }
}
