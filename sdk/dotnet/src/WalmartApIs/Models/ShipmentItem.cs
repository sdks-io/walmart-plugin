using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Item information for a shipment, as returned by <c>getShipmentItems</c> (aligned with the Inbound Order Workflow upstream <c>ShipmentItem</c> shape).
/// </summary>
public record ShipmentItem
{
    /// <summary>
    /// The shipment this item row belongs to (upstream ShipmentId).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shipmentId")]
    public string? ShipmentId { get; init; }

    /// <summary>
    /// The seller's SKU for this item (upstream sku; Amazon SP-API-parity name SellerSKU).
    /// </summary>
    [JsonPropertyName("sellerSku")]
    public required string SellerSku
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Walmart Fulfillment Network SKU for this item (upstream reuses the legacy <c>gtin</c> field slot to carry this value; Amazon SP-API-parity name FulfillmentNetworkSKU).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("fulfillmentNetworkSKU")]
    public string? FulfillmentNetworkSku { get; init; }

    /// <summary>
    /// Quantity of this item shipped (upstream QuantityShipped).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("quantityShipped")]
    public int? QuantityShipped { get; init; }

    /// <summary>
    /// Quantity of this item received (upstream QuantityReceived).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("quantityReceived")]
    public int? QuantityReceived { get; init; }

    /// <summary>
    /// Quantity of this item per inner pack/case (upstream QuantityInCase).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("quantityInCase")]
    public int? QuantityInCase { get; init; }

    /// <summary>
    /// Release date, ISO 8601 date format YYYY-MM-DD (upstream ReleaseDate).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("releaseDate")]
    public string? ReleaseDate { get; init; }

    /// <summary>
    /// Preparation instructions for this item (upstream PrepDetailsList).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("prepDetails")]
    public IReadOnlyList<ShipmentItemPrepDetail>? PrepDetails { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ShipmentItem? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return ShipmentId.ValueEquals(other.ShipmentId)
            && SellerSku.ValueEquals(other.SellerSku)
            && FulfillmentNetworkSku.ValueEquals(other.FulfillmentNetworkSku)
            && QuantityShipped.ValueEquals(other.QuantityShipped)
            && QuantityReceived.ValueEquals(other.QuantityReceived)
            && QuantityInCase.ValueEquals(other.QuantityInCase)
            && ReleaseDate.ValueEquals(other.ReleaseDate)
            && PrepDetails.ValueEquals(other.PrepDetails)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(ShipmentId);
        hash.AddValue(SellerSku);
        hash.AddValue(FulfillmentNetworkSku);
        hash.AddValue(QuantityShipped);
        hash.AddValue(QuantityReceived);
        hash.AddValue(QuantityInCase);
        hash.AddValue(ReleaseDate);
        hash.AddValue(PrepDetails);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
