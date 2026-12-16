using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record GetRatesRequest
{
    [JsonPropertyName("shipTo")]
    public required AddressMerchantFulfillmentSellerFulfilledLabels ShipTo
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("shipFrom")]
    public required AddressMerchantFulfillmentSellerFulfilledLabels ShipFrom
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("returnTo")]
    public AddressMerchantFulfillmentSellerFulfilledLabels? ReturnTo { get; init; }

    /// <summary>
    /// When the shipment will be tendered to the carrier.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shipDate")]
    public DateTimeOffset? ShipDate { get; init; }

    [JsonPropertyName("packages")]
    [MinLength(1)]
    public required IReadOnlyList<Package> Packages
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("channelDetails")]
    public required ChannelDetails ChannelDetails
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Optional seller-supplied filter to restrict the rate quote to
    /// a specific carrier(s) and/or service(s).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("serviceSelection")]
    public ServiceSelection? ServiceSelection { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("valueAddedServices")]
    public IReadOnlyList<RequestedValueAddedService>? ValueAddedServices { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(GetRatesRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return ShipTo.ValueEquals(other.ShipTo)
            && ShipFrom.ValueEquals(other.ShipFrom)
            && ReturnTo.ValueEquals(other.ReturnTo)
            && ShipDate.ValueEquals(other.ShipDate)
            && Packages.ValueEquals(other.Packages)
            && ChannelDetails.ValueEquals(other.ChannelDetails)
            && ServiceSelection.ValueEquals(other.ServiceSelection)
            && ValueAddedServices.ValueEquals(other.ValueAddedServices)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(ShipTo);
        hash.AddValue(ShipFrom);
        hash.AddValue(ReturnTo);
        hash.AddValue(ShipDate);
        hash.AddValue(Packages);
        hash.AddValue(ChannelDetails);
        hash.AddValue(ServiceSelection);
        hash.AddValue(ValueAddedServices);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
