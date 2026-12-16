using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Monetary amount and currency.
/// </summary>
public record MoneyTypeProductFees
{
    /// <summary>
    /// Three-letter ISO 4217 currency code.
    /// </summary>
    [JsonPropertyName("CurrencyCode")]
    public required string CurrencyCode
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Monetary amount.
    /// </summary>
    [JsonPropertyName("Amount")]
    public required double Amount { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
