using WalmartApIs.Core.Validation.Attributes;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Requests.WfsInbound;

/// <summary>
/// The inputs of the GetLabels operation.
/// </summary>
public sealed record GetLabelsRequest
{
    /// <summary>
    /// Identifier of a shipment.
    /// </summary>
    public required string ShipmentId { get; init; }

    /// <summary>
    /// The page size/format to use for label printing (upstream <c>PageType</c>). Determines the physical layout of the generated label file.
    /// </summary>
    public required PageType PageType { get; init; }

    /// <summary>
    /// The type of label to retrieve (upstream <c>LabelType</c>). <c>UNIQUE</c> is a carrier-assigned unique shipping label (PARCEL shipments only); <c>BARCODE_2D</c> is a 2D barcode receiving/box label; <c>PALLET</c> is a pallet receiving label (non-PARCEL modes only).
    /// </summary>
    public required LabelType LabelType { get; init; }

    /// <summary>
    /// The page size for paginating through the total packages' labels. Maximum 1000 (upstream <c>PageSize</c>, default 100).
    /// </summary>
    [Minimum(1)]
    [Maximum(1000)]
    public int? PageSize { get; init; }

    /// <summary>
    /// The zero-based page start index for paginating through the total packages' labels (upstream <c>PageStartIndex</c>, default 0).
    /// </summary>
    [Minimum(0)]
    public int? PageStartIndex { get; init; }
}
