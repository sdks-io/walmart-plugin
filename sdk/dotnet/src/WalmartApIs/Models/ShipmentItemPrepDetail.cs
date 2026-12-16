using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// One preparation instruction for a shipment item, as returned by <c>getShipmentItems</c> (upstream <c>PrepDetail</c>). Upstream documents <c>PrepInstruction</c>/<c>PrepOwner</c> on this particular schema as free strings, but the v4 contract aligns them to the same <c>BAG</c>/<c>TAPE</c>/<c>WRAP</c>/<c>LABEL</c> and <c>SELLER</c>/<c>WALMART</c> vocabulary formally enumerated elsewhere in this same upstream spec (<c>listInboundPlanItems</c>'s <c>PrepInstruction</c> schema) -- safe to enforce as a hard enum here since this is a net-new v4 response shape.
/// </summary>
public record ShipmentItemPrepDetail
{
    /// <summary>
    /// Type of preparation required. Possible values: BAG, TAPE, WRAP, LABEL.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("prepInstruction")]
    public PrepInstructionFulfillmentInboundShipments? PrepInstruction { get; init; }

    /// <summary>
    /// Party responsible for the prep. Possible values: SELLER, WALMART.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("prepOwner")]
    public PrepOwner? PrepOwner { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
