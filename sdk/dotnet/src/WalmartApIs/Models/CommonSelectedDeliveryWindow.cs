using System;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Selected delivery window attributes.
/// </summary>
public record CommonSelectedDeliveryWindow
{
    /// <summary>
    /// The type of delivery window availability. Values: <c>AVAILABLE</c>, <c>BLOCKED</c>, <c>CONGESTED</c>, <c>DISCOUNTED</c>.
    /// </summary>
    [JsonPropertyName("availabilityType")]
    public required string AvailabilityType
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Identifier of a delivery window option.
    /// </summary>
    [JsonPropertyName("deliveryWindowOptionId")]
    [StringLength(38, MinimumLength = 36)]
    [RegularExpression("^[a-zA-Z0-9-]*$")]
    public required string DeliveryWindowOptionId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// The timestamp at which this window can no longer be edited.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("editableUntil")]
    public DateTimeOffset? EditableUntil { get; init; }

    /// <summary>
    /// The end timestamp of the window. In ISO 8601 local datetime format with pattern <c>yyyy-MM-ddTHH:mm</c>, in the local time of the destination fulfillment center, so it carries no UTC offset.
    /// </summary>
    [JsonPropertyName("endDate")]
    public required string EndDate
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// The start timestamp of the window. In ISO 8601 local datetime format with pattern <c>yyyy-MM-ddTHH:mm</c>, in the local time of the destination fulfillment center, so it carries no UTC offset.
    /// </summary>
    [JsonPropertyName("startDate")]
    public required string StartDate
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
