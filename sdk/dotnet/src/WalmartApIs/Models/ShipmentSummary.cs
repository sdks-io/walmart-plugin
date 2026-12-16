using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Summary details for a single shipment, as returned by <c>getShipments</c> (aligned with the Inbound Order Workflow upstream <c>ShipmentData</c> shape). A deliberately smaller/flatter shape than the full <c>Shipment</c> returned by <c>getShipment</c> -- upstream's list-search endpoint returns only these fields, not the full shipment detail.
/// </summary>
public record ShipmentSummary
{
    /// <summary>
    /// Identifier of the shipment (external reference id) (upstream ShipmentId).
    /// </summary>
    [JsonPropertyName("shipmentId")]
    public required string ShipmentId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Specific details to identify a place.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shipFromAddress")]
    public CommonAddress? ShipFromAddress { get; init; }

    /// <summary>
    /// The Ship Node identifier for the destination fulfillment center (upstream DestinationFulfillmentCenterId).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("destinationFulfillmentCenterId")]
    public string? DestinationFulfillmentCenterId { get; init; }

    /// <summary>
    /// The status of a shipment, as returned by <c>getShipments</c> (upstream <c>ShipmentStatusList</c> / <c>ShipmentData.ShipmentStatus</c>). A hard enum here is safe -- this is a net-new v4 response shape with no pre-existing consumers, unlike the free-string <c>Shipment.status</c> field on the <c>getShipment</c> sibling op (which carries the same vocabulary PLUS <c>UNCONFIRMED</c>, kept as a free string there for that op's own historical reasons).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("status")]
    public ShipmentStatus? Status { get; init; }

    /// <summary>
    /// Labeling requirement for the shipment (upstream <c>LabelPrepType</c>). NOTE : upstream renamed the first value from <c>NO_LABEL</c> to <c>SELLER_LABEL</c> -- same meaning (seller supplies their own label), clearer name.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("labelPrepType")]
    public LabelPrepType? LabelPrepType { get; init; }

    /// <summary>
    /// Whether cases are required for this shipment (upstream AreCasesRequired).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("areCasesRequired")]
    public bool? AreCasesRequired { get; init; }

    /// <summary>
    /// The confirmed need-by / estimated delivery date for the shipment, ISO 8601 datetime (upstream ConfirmedNeedByDate).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("confirmedNeedByDate")]
    public string? ConfirmedNeedByDate { get; init; }

    /// <summary>
    /// How box contents were declared for this shipment (upstream <c>BoxContentsSource</c>). NOTE: distinct vocabulary from the shared <c>BoxContentInformationSource</c> enum used on <c>Box</c> -- that schema models a DIFFERENT upstream concept (box-level packing-plan input) with its own <c>BOX_CONTENT_PROVIDED</c>/<c>MANUAL_PROCESS</c>/<c>BARCODE_2D</c> values; do not conflate the two.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("boxContentsSource")]
    public ShipmentBoxContentsSource? BoxContentsSource { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
