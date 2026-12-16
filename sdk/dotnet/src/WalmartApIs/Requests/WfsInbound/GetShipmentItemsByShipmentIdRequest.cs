using WalmartApIs.Core.Validation.Attributes;

namespace WalmartApIs.Requests.WfsInbound;

/// <summary>
/// The inputs of the GetShipmentItemsByShipmentId operation.
/// </summary>
public sealed record GetShipmentItemsByShipmentIdRequest
{
    /// <summary>
    /// Identifier of a confirmed shipment (shipmentRefId / externalReferenceId).
    /// </summary>
    public required string ShipmentId { get; init; }

    /// <summary>
    /// The number of items to return in the response matching the given query.
    /// </summary>
    [Minimum(1)]
    [Maximum(100)]
    public int PageSize { get; init; } = 10;

    /// <summary>
    /// A token to fetch a certain page when there are multiple pages worth of results. Pass the value of <c>pagination.nextToken</c> from a previous response to fetch the next page. Upstream Inbound Order Workflow returns this cursor as <c>NextToken</c> in the response payload ; it is mapped through unchanged into <c>pagination.nextToken</c> here -- the request-side parameter name stays <c>paginationToken</c> for consistency with every other list operation in this API.
    /// </summary>
    public string? PaginationToken { get; init; }
}
