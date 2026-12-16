using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Contains information pertaining to a transportation option and the related carrier.
/// </summary>
public record CommonTransportationOption
{
    /// <summary>
    /// The carrier for the inbound shipment.
    /// </summary>
    [JsonPropertyName("carrier")]
    public required CommonCarrier Carrier
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Contains details for a transportation carrier appointment.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("carrierAppointment")]
    public CommonCarrierAppointment? CarrierAppointment { get; init; }

    /// <summary>
    /// Identifies a list of preconditions for confirming the transportation option.
    /// </summary>
    [JsonPropertyName("preconditions")]
    public required IReadOnlyList<string> Preconditions
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// The estimated shipping cost associated with the transportation option.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("quote")]
    public CommonQuote? Quote { get; init; }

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
    /// Mode of shipment transportation, passed through from the Inbound Order Workflow upstream as-is. Possible values: <c>PARCEL</c>, <c>LTL</c>, <c>FTL</c>.
    /// </summary>
    [JsonPropertyName("shippingMode")]
    [StringLength(1024, MinimumLength = 1)]
    public required string ShippingMode
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Shipping program for the option. Possible values: <c>WALMART_PREFERRED_CARRIER</c> (the Walmart Preferred Carrier program), <c>USE_YOUR_OWN_CARRIER</c>.
    /// </summary>
    [JsonPropertyName("shippingSolution")]
    [StringLength(1024, MinimumLength = 1)]
    public required string ShippingSolution
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Identifier of a transportation option.
    /// </summary>
    [JsonPropertyName("transportationOptionId")]
    [StringLength(38, MinimumLength = 1)]
    [RegularExpression("^[a-zA-Z0-9-]*$")]
    public required string TransportationOptionId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CommonTransportationOption? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Carrier.ValueEquals(other.Carrier)
            && CarrierAppointment.ValueEquals(other.CarrierAppointment)
            && Preconditions.ValueEquals(other.Preconditions)
            && Quote.ValueEquals(other.Quote)
            && ShipmentId.ValueEquals(other.ShipmentId)
            && ShippingMode.ValueEquals(other.ShippingMode)
            && ShippingSolution.ValueEquals(other.ShippingSolution)
            && TransportationOptionId.ValueEquals(other.TransportationOptionId)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Carrier);
        hash.AddValue(CarrierAppointment);
        hash.AddValue(Preconditions);
        hash.AddValue(Quote);
        hash.AddValue(ShipmentId);
        hash.AddValue(ShippingMode);
        hash.AddValue(ShippingSolution);
        hash.AddValue(TransportationOptionId);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
