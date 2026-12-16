using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Information pertaining to the preparation of inbound goods.
/// </summary>
public record CommonPrepInstruction
{
    /// <summary>
    /// The type and amount of currency.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("fee")]
    public CommonCurrency? Fee { get; init; }

    /// <summary>
    /// Owner of the preparation (upstream Inbound Order Workflow <c>prepOwner</c>). Options include <c>SELLER</c>, <c>WALMART</c>, or <c>NONE</c>.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("prepOwner")]
    [StringLength(1024, MinimumLength = 1)]
    public string? PrepOwner { get; init; }

    /// <summary>
    /// Type of preparation that should be done (upstream Inbound Order Workflow <c>prepType</c>). WFS currently supports Labeling and Polybagging in practice; <c>listInboundPlanItems</c> formally enumerates this same concept as <c>BAG</c>, <c>TAPE</c>, <c>WRAP</c>, <c>LABEL</c>.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("prepType")]
    [StringLength(1024, MinimumLength = 1)]
    public string? PrepType { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
