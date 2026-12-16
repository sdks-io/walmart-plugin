using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Canonical monetary amount (string value + ISO 4217 currency code).
/// </summary>
public record CommonMoney
{
    /// <summary>
    /// Monetary amount as string to preserve precision
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("amount")]
    public string? Amount { get; init; }

    /// <summary>
    /// ISO 4217 three-letter currency code.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("currencyCode")]
    public string? CurrencyCode { get; init; } = "USD";

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
