using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record PerShippingChargeRequest
{
    /// <summary>
    /// Weight unit of measure the charges apply to.
    /// </summary>
    [JsonPropertyName("unitOfMeasure")]
    public required string UnitOfMeasure
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Monetary amount on a request (string value + ISO currency code).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shippingAndHandling")]
    public MoneyRequest? ShippingAndHandling { get; init; }

    /// <summary>
    /// Monetary amount on a request (string value + ISO currency code).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("chargePerWeight")]
    public MoneyRequest? ChargePerWeight { get; init; }

    /// <summary>
    /// Monetary amount on a request (string value + ISO currency code).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("chargePerItem")]
    public MoneyRequest? ChargePerItem { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
