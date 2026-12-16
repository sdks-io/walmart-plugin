using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Estimated time range in which an item is likely to ship after an order is placed.
/// </summary>
public record DetailedShippingTimeType
{
    /// <summary>
    /// Minimum estimated time, in hours, until the item is likely to ship after the order is placed.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("minimumHours")]
    public long? MinimumHours { get; init; }

    /// <summary>
    /// Maximum estimated time, in hours, until the item is likely to ship after the order is placed.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("maximumHours")]
    public long? MaximumHours { get; init; }

    /// <summary>
    /// Date when the item will be available for shipping.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("availableDate")]
    public string? AvailableDate { get; init; }

    /// <summary>
    /// Indicates whether the item is available for shipping now, on a known future date, or on an unspecified future date.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("availabilityType")]
    public AvailabilityType? AvailabilityType { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
