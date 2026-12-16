using System.Collections.Generic;

namespace WalmartApIs.Requests.WfsInbound;

/// <summary>
/// The inputs of the GetPrepInstructions operation.
/// </summary>
public sealed record GetPrepInstructionsRequest
{
    /// <summary>
    /// The two-letter country code of the destination the item(s) will ship to.
    /// </summary>
    public required string ShipToCountryCode { get; init; }

    /// <summary>
    /// A list of seller SKUs to retrieve prep instructions for.
    /// </summary>
    public IReadOnlyList<string>? SellerSkuList { get; init; }

    /// <summary>
    /// A list of ASINs to retrieve prep instructions for.
    /// </summary>
    public IReadOnlyList<string>? AsinList { get; init; }
}
