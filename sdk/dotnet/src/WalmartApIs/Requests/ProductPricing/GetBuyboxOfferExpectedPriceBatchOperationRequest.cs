using WalmartApIs.Models;

namespace WalmartApIs.Requests.ProductPricing;

/// <summary>
/// The inputs of the GetBuyboxOfferExpectedPriceBatch operation.
/// </summary>
public sealed record GetBuyboxOfferExpectedPriceBatchOperationRequest
{
    public required GetBuyboxOfferExpectedPriceBatchRequest Body { get; init; }
}
