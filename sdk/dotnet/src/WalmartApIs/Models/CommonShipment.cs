using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Contains information pertaining to a shipment in an inbound plan.
/// </summary>
public record CommonShipment
{
    /// <summary>
    /// The seller's contact information.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("contactInformation")]
    public CommonContactInformation? ContactInformation { get; init; }

    /// <summary>
    /// Specifies the date that the seller expects their shipment will be shipped.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("dates")]
    public CommonDates? Dates { get; init; }

    /// <summary>
    /// The Walmart Ship Node address and warehouse ID.
    /// </summary>
    [JsonPropertyName("destination")]
    public required CommonShipmentDestination Destination
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Freight information describes the SKUs that are in transit.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("freightInformation")]
    public CommonFreightInformation? FreightInformation { get; init; }

    /// <summary>
    /// The name of the shipment.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("name")]
    public string? Name { get; init; }

    /// <summary>
    /// The identifier of a placement option.
    /// </summary>
    [JsonPropertyName("placementOptionId")]
    [StringLength(38, MinimumLength = 1)]
    [RegularExpression("^[a-zA-Z0-9-]*$")]
    public required string PlacementOptionId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Selected delivery window attributes.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("selectedDeliveryWindow")]
    public CommonSelectedDeliveryWindow? SelectedDeliveryWindow { get; init; }

    /// <summary>
    /// Identifier of a transportation option.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("selectedTransportationOptionId")]
    [StringLength(38, MinimumLength = 38)]
    [RegularExpression("^[a-zA-Z0-9-]*$")]
    public string? SelectedTransportationOptionId { get; init; }

    /// <summary>
    /// List of self ship appointment details.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("selfShipAppointmentDetails")]
    public IReadOnlyList<CommonSelfShipAppointmentDetails>? SelfShipAppointmentDetails { get; init; }

    /// <summary>
    /// The confirmed shipment ID which shows up on labels.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shipmentConfirmationId")]
    [StringLength(1024, MinimumLength = 1)]
    public string? ShipmentConfirmationId { get; init; }

    /// <summary>
    /// Identifier of a shipment.
    /// </summary>
    [JsonPropertyName("shipmentId")]
    [StringLength(38, MinimumLength = 1)]
    [RegularExpression("^[a-zA-Z0-9-]*$")]
    public required string ShipmentId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Specifies the 'ship from' address for the shipment.
    /// </summary>
    [JsonPropertyName("source")]
    public required CommonShipmentSource Source
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// The status of a shipment. Possible values: <c>PENDING_SHIPMENT_DETAILS</c>, <c>CARRIER_PENDING</c>, <c>TRACKING_NEEDED</c>, <c>ISSUES</c>, <c>OUT_FOR_DELIVERY</c>, <c>AWAITING_TRANSIT</c>, <c>IN_TRANSIT</c>, <c>TRANSFER_IN_PROGRESS</c>, <c>ARRIVED</c>, <c>RECEIVING</c>, <c>COMPLETED</c>, <c>CANCELLED</c>, <c>CLOSED</c>, <c>UNCONFIRMED</c>, <c>PROCESSING</c>. (aligned with the Inbound Order Workflow upstream vocabulary)
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("status")]
    [StringLength(1024, MinimumLength = 1)]
    public string? Status { get; init; }

    /// <summary>
    /// Tracking information for LTL and SPD shipments.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("trackingDetails")]
    public CommonTrackingDetails? TrackingDetails { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CommonShipment? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return ContactInformation.ValueEquals(other.ContactInformation)
            && Dates.ValueEquals(other.Dates)
            && Destination.ValueEquals(other.Destination)
            && FreightInformation.ValueEquals(other.FreightInformation)
            && Name.ValueEquals(other.Name)
            && PlacementOptionId.ValueEquals(other.PlacementOptionId)
            && SelectedDeliveryWindow.ValueEquals(other.SelectedDeliveryWindow)
            && SelectedTransportationOptionId.ValueEquals(other.SelectedTransportationOptionId)
            && SelfShipAppointmentDetails.ValueEquals(other.SelfShipAppointmentDetails)
            && ShipmentConfirmationId.ValueEquals(other.ShipmentConfirmationId)
            && ShipmentId.ValueEquals(other.ShipmentId)
            && Source.ValueEquals(other.Source)
            && Status.ValueEquals(other.Status)
            && TrackingDetails.ValueEquals(other.TrackingDetails)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(ContactInformation);
        hash.AddValue(Dates);
        hash.AddValue(Destination);
        hash.AddValue(FreightInformation);
        hash.AddValue(Name);
        hash.AddValue(PlacementOptionId);
        hash.AddValue(SelectedDeliveryWindow);
        hash.AddValue(SelectedTransportationOptionId);
        hash.AddValue(SelfShipAppointmentDetails);
        hash.AddValue(ShipmentConfirmationId);
        hash.AddValue(ShipmentId);
        hash.AddValue(Source);
        hash.AddValue(Status);
        hash.AddValue(TrackingDetails);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
