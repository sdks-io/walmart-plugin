using WalmartApIs.Models.Enums;

namespace WalmartApIs.Requests.WfsInbound;

/// <summary>
/// The inputs of the GetItemEligibilityPreview operation.
/// </summary>
public sealed record GetItemEligibilityPreviewRequest
{
    /// <summary>
    /// Walmart item identifier for which to retrieve an eligibility preview.
    /// </summary>
    public required string ItemId { get; init; }

    /// <summary>
    /// Program for which to evaluate item eligibility.
    /// </summary>
    public required ProgramGetItemEligibilityPreview Program { get; init; }

    /// <summary>
    /// Marketplace identifier to use when determining item eligibility.
    /// </summary>
    public string? MarketplaceIds { get; init; }
}
