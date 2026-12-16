using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Order identifier and shipping address.
/// </summary>
public record GetOrderAddressResponse
{
    /// <summary>
    /// Shipping address for the purchase order. Do not log response bodies containing shipping addresses.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("payload")]
    public PayloadGetOrderAddressResponse? Payload { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
