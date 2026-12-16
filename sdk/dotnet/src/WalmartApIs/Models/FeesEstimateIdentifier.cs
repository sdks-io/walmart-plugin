using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Item identifier and request information associated with the fee estimate result.
/// </summary>
public record FeesEstimateIdentifier
{
    /// <summary>
    /// Marketplace identifier associated with the fee estimate result.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("MarketplaceId")]
    public string? MarketplaceId { get; init; }

    /// <summary>
    /// Type of item identifier associated with the fee estimate result.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("IdType")]
    public IdTypeFeesEstimateIdentifier? IdType { get; init; }

    /// <summary>
    /// Item identifier associated with the fee estimate result.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("IdValue")]
    public string? IdValue { get; init; }

    /// <summary>
    /// Indicates whether Walmart Fulfillment Services (WFS) fulfills the item.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("IsWalmartFulfilled")]
    public bool? IsWalmartFulfilled { get; init; }

    /// <summary>
    /// Price information used to estimate fees.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("PriceToEstimateFees")]
    public PriceToEstimateFees? PriceToEstimateFees { get; init; }

    /// <summary>
    /// Seller identifier associated with the fee estimate result.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("SellerId")]
    public string? SellerId { get; init; }

    /// <summary>
    /// Identifier provided in the request and returned with the fee estimate result.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("SellerInputIdentifier")]
    public string? SellerInputIdentifier { get; init; }

    /// <summary>
    /// Fulfillment program information associated with the fee estimate request.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("OptionalFulfillmentProgram")]
    public string? OptionalFulfillmentProgram { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
