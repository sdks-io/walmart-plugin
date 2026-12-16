using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record PerShippingCharge
{
    /// <summary>
    /// Weight unit of measure the charges apply to.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("unitOfMeasure")]
    public string? UnitOfMeasure { get; init; }

    /// <summary>
    /// Canonical monetary amount (string value + ISO currency code).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shippingAndHandling")]
    public MoneyShippingManagement? ShippingAndHandling { get; init; }

    /// <summary>
    /// Canonical monetary amount (string value + ISO currency code).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("chargePerWeight")]
    public MoneyShippingManagement? ChargePerWeight { get; init; }

    /// <summary>
    /// Canonical monetary amount (string value + ISO currency code).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("chargePerItem")]
    public MoneyShippingManagement? ChargePerItem { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
