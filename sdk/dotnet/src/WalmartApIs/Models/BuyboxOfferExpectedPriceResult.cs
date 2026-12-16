using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Buybox offer expected price result for a specific offer.
/// </summary>
public record BuyboxOfferExpectedPriceResult
{
    /// <summary>
    /// Buybox offer expected price for a seller SKU.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("buyboxOfferExpectedPrice")]
    public BuyboxOfferExpectedPrice? BuyboxOfferExpectedPrice { get; init; }

    /// <summary>
    /// Status of the buybox offer expected price (BOEP) request.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("resultStatus")]
    public string? ResultStatus { get; init; }

    /// <summary>
    /// Buybox offer information, including the offer identifier, item condition, and price.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("competingBuyboxOffer")]
    public BuyboxOffer? CompetingBuyboxOffer { get; init; }

    /// <summary>
    /// Buybox offer information, including the offer identifier, item condition, and price.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("currentBuyboxOffer")]
    public BuyboxOffer? CurrentBuyboxOffer { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
