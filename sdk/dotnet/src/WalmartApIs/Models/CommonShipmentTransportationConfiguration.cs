using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Details needed to generate the transportation options.
/// </summary>
public record CommonShipmentTransportationConfiguration
{
    /// <summary>
    /// The seller's contact information.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("contactInformation")]
    public CommonContactInformation? ContactInformation { get; init; }

    /// <summary>
    /// Freight information describes the SKUs that are in transit.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("freightInformation")]
    public CommonFreightInformation? FreightInformation { get; init; }

    /// <summary>
    /// List of pallet configuration inputs.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("pallets")]
    public IReadOnlyList<CommonPalletInput>? Pallets { get; init; }

    /// <summary>
    /// Contains only a starting DateTime.
    /// </summary>
    [JsonPropertyName("readyToShipWindow")]
    public required CommonWindowInput ReadyToShipWindow
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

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

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CommonShipmentTransportationConfiguration? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return ContactInformation.ValueEquals(other.ContactInformation)
            && FreightInformation.ValueEquals(other.FreightInformation)
            && Pallets.ValueEquals(other.Pallets)
            && ReadyToShipWindow.ValueEquals(other.ReadyToShipWindow)
            && ShipmentId.ValueEquals(other.ShipmentId)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(ContactInformation);
        hash.AddValue(FreightInformation);
        hash.AddValue(Pallets);
        hash.AddValue(ReadyToShipWindow);
        hash.AddValue(ShipmentId);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
