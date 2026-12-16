using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Core.Validation.Attributes;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Fulfillment availability information for a listing.
/// </summary>
public record FulfillmentAvailability
{
    /// <summary>
    /// Fulfillment channel code for the listing.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("fulfillmentChannelCode")]
    public FulfillmentChannelCode? FulfillmentChannelCode { get; init; }

    /// <summary>
    /// Quantity of the listing available for fulfillment.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("quantity")]
    [Minimum(0)]
    public int? Quantity { get; init; }

    /// <summary>
    /// Lead time to deploy, expressed as an ISO 8601 duration.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("leadTimeToDeploy")]
    public string? LeadTimeToDeploy { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
