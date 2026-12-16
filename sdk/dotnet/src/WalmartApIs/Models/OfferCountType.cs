using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Total number of offers for the specified condition and fulfillment channel.
/// </summary>
public record OfferCountType
{
    /// <summary>
    /// Indicates the item condition. Examples include New, Restored, and Pre-Owned.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("condition")]
    public string? Condition { get; init; }

    /// <summary>
    /// Indicates whether the item is fulfilled by the seller or by Walmart Fulfillment Services.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("fulfillmentChannel")]
    public FulfillmentChannelType? FulfillmentChannel { get; init; }

    /// <summary>
    /// Number of offers in the specified fulfillment channel that meet the specified item condition.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("OfferCount")]
    public int? OfferCount { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
