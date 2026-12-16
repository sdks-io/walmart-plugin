using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using WalmartApIs.Models;

namespace WalmartApIs.Requests.ProductFees;

/// <summary>
/// The inputs of the GetMyFeesEstimates operation.
/// </summary>
public sealed record GetMyFeesEstimatesRequest
{
    /// <summary>
    /// Fee estimate requests for items identified by Walmart Item ID or seller SKU, including pricing and fulfillment information.
    /// </summary>
    [MaxLength(20)]
    public required IReadOnlyList<FeesEstimateByIdRequest> Body { get; init; }
}
