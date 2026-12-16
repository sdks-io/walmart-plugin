using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Operating settings for the supply source — time zone and the processing calendar.
/// </summary>
public record SupplySourceConfiguration
{
    /// <summary>
    /// Time zone the supply source operates in (e.g. PST).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("timeZone")]
    public string? TimeZone { get; init; }

    /// <summary>
    /// Operating calendar for the supply source — which weekdays it processes orders, the daily order cut-off, and one-off non-working dates.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("operationalConfiguration")]
    public OperationalConfiguration? OperationalConfiguration { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
