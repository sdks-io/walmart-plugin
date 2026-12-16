using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Seller feedback information, including the percentage of positive feedback and total number of ratings.
/// </summary>
public record SellerFeedbackType
{
    /// <summary>
    /// Percentage of positive feedback for the seller during the past 365 days.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("SellerPositiveFeedbackRating")]
    public double? SellerPositiveFeedbackRating { get; init; }

    /// <summary>
    /// Number of ratings received for the seller.
    /// </summary>
    [JsonPropertyName("FeedbackCount")]
    public required long FeedbackCount { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
