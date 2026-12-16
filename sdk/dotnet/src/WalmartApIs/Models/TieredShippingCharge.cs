using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record TieredShippingCharge
{
    /// <summary>
    /// Lower bound of the tier.
    /// </summary>
    [JsonPropertyName("minLimit")]
    public required double MinLimit { get; init; }

    /// <summary>
    /// Upper bound of the tier.
    /// </summary>
    [JsonPropertyName("maxLimit")]
    public required double MaxLimit { get; init; }

    /// <summary>
    /// Canonical monetary amount (string value + ISO currency code).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shipCharge")]
    public MoneyShippingManagement? ShipCharge { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
