using System;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Monetary amount on a request (string value + ISO currency code).
/// </summary>
public record MoneyRequest
{
    /// <summary>
    /// Monetary amount as a string to preserve precision.
    /// </summary>
    [JsonPropertyName("amount")]
    [RegularExpression("^\\d+(\\.\\d{1,6})?$")]
    public required string Amount
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// ISO 4217 currency code.
    /// </summary>
    [JsonPropertyName("currencyCode")]
    public required string CurrencyCode
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
