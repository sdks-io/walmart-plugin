namespace WalmartApIs.Requests.WfsInbound;

/// <summary>
/// The inputs of the GetBillOfLading operation.
/// </summary>
public sealed record GetBillOfLadingRequest
{
    /// <summary>
    /// Identifier of a shipment.
    /// </summary>
    public required string ShipmentId { get; init; }
}
