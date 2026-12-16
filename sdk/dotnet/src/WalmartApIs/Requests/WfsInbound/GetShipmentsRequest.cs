using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Requests.WfsInbound;

/// <summary>
/// The inputs of the GetShipments operation.
/// </summary>
public sealed record GetShipmentsRequest
{
    /// <summary>
    /// Determines which combination of filters below is required (upstream <c>QueryType</c>).
    /// </summary>
    public required ShipmentsQueryType QueryType { get; init; }

    /// <summary>
    /// Shipment identifiers (external reference ids) to filter by. When <c>queryType=SHIPMENT</c>, exactly one of <c>shipmentIdList</c>/<c>shipmentStatusList</c> is required -- never both, never neither . Maximum 999 entries (upstream <c>ShipmentIdList</c>).
    /// </summary>
    [MaxLength(999)]
    public IReadOnlyList<string>? ShipmentIdList { get; init; }

    /// <summary>
    /// Shipment statuses to filter by (upstream <c>ShipmentStatusList</c>; same vocabulary as <c>getShipment</c>'s free-string <c>status</c> field, minus <c>UNCONFIRMED</c>, which upstream documents as never applying to a confirmed shipment). When <c>queryType=SHIPMENT</c>, exactly one of <c>shipmentIdList</c>/<c>shipmentStatusList</c> is required -- never both, never neither ; for <c>queryType=DATE_RANGE</c> it remains an optional additional filter.
    /// </summary>
    public IReadOnlyList<ShipmentStatus>? ShipmentStatusList { get; init; }

    /// <summary>
    /// Only return shipments last updated at or after this date, ISO 8601 datetime. Required when <c>queryType=DATE_RANGE</c> (upstream <c>LastUpdatedAfter</c>).
    /// </summary>
    public string? LastUpdatedAfter { get; init; }

    /// <summary>
    /// Only return shipments last updated at or before this date, ISO 8601 datetime. Optional when <c>queryType=DATE_RANGE</c>, defaults to now (upstream <c>LastUpdatedBefore</c>).
    /// </summary>
    public string? LastUpdatedBefore { get; init; }

    /// <summary>
    /// A token to fetch the next page of a previous <c>getShipments</c> query. Pass the value of <c>pagination.nextToken</c> from a previous response. Required when <c>queryType=NEXT_TOKEN</c>. Forwarded upstream as <c>NextToken</c>.
    /// </summary>
    public string? PaginationToken { get; init; }
}
