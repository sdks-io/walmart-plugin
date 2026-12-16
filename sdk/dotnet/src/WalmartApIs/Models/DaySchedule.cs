using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record DaySchedule
{
    /// <summary>
    /// Whether the supply source processes orders on this day.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("isWorkingDay")]
    public bool? IsWorkingDay { get; init; }

    /// <summary>
    /// Local order cut-off time, 24-hour HH:mm. Omitted on non-working days.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("cutOffTime")]
    [RegularExpression("^([01][0-9]|2[0-3]):[0-5][0-9]$")]
    public string? CutOffTime { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
