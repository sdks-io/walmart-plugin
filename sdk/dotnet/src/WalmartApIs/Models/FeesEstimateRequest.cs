using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Pricing and fulfillment information used to estimate fees for an item.
/// </summary>
public record FeesEstimateRequest
{
    /// <summary>
    /// Marketplace identifier.
    /// </summary>
    [JsonPropertyName("MarketplaceId")]
    public required string MarketplaceId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Indicates whether Walmart Fulfillment Services (WFS) fulfills the item. <c>true</c> indicates WFS fulfillment; <c>false</c> indicates seller fulfillment.
    /// </summary>
    [JsonPropertyName("IsWalmartFulfilled")]
    public required bool IsWalmartFulfilled { get; init; }

    /// <summary>
    /// Price information used to estimate fees.
    /// </summary>
    [JsonPropertyName("PriceToEstimateFees")]
    public required PriceToEstimateFees PriceToEstimateFees
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Identifier provided in the request and returned in SellerInputIdentifier to correlate the fee estimate result with the request.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("Identifier")]
    public string? Identifier { get; init; }

    /// <summary>
    /// Fulfillment program used for the fee estimate.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("OptionalFulfillmentProgram")]
    public OptionalFulfillmentProgram? OptionalFulfillmentProgram { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
