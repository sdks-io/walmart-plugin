using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// One preparation instruction for a shipment item (upstream <c>PrepDetailsList</c> entry).
/// </summary>
public record ShipmentItemByShipmentIdPrepDetail
{
    /// <summary>
    /// Preparation instruction type (Labeling or Polybagging).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("prepInstruction")]
    public string? PrepInstruction { get; init; }

    /// <summary>
    /// Who performs the prep. Currently hardcoded to <c>WALMART</c> upstream.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("prepOwner")]
    public string? PrepOwner { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
