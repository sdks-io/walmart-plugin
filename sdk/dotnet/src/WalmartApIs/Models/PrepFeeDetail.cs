using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// The prep fee associated with a single prep instruction.
/// </summary>
public record PrepFeeDetail
{
    /// <summary>
    /// A single preparation action applicable to an item.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("prepInstruction")]
    public PrepInstruction? PrepInstruction { get; init; }

    /// <summary>
    /// A currency-denominated fee amount.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("feePerUnit")]
    public PrepFeeAmount? FeePerUnit { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
