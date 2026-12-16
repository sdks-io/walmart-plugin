using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Core.Validation.Attributes;

namespace WalmartApIs.Models;

/// <summary>
/// Item information for a confirmed inbound shipment, looked up directly by shipment identifier (v0 lookup; no inboundPlanId required).
/// </summary>
public record ShipmentItemByShipmentId
{
    /// <summary>
    /// The merchant SKU, a merchant-supplied identifier for a specific SKU (upstream Inbound Order Workflow <c>sku</c>; also referred to as <c>sellerSku</c> in Amazon SP-API-parity contexts).
    /// </summary>
    [JsonPropertyName("msku")]
    [StringLength(255, MinimumLength = 1)]
    public required string Msku
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Walmart Fulfillment Network SKU (FNSKU) -- a WFS-assigned identifier for this item within the fulfillment network. Upstream reuses the legacy <c>gtin</c> field slot to carry this value (also referred to as <c>FulfillmentNetworkSKU</c> in Amazon SP-API-parity contexts).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("fnsku")]
    public string? Fnsku { get; init; }

    /// <summary>
    /// The quantity of this item shipped.
    /// </summary>
    [JsonPropertyName("quantityShipped")]
    [Minimum(0)]
    public required int QuantityShipped { get; init; }

    /// <summary>
    /// The quantity of this item received at the fulfillment center.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("quantityReceived")]
    [Minimum(0)]
    public int? QuantityReceived { get; init; }

    /// <summary>
    /// The item quantity per inner pack / case.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("quantityInCase")]
    [Minimum(0)]
    public int? QuantityInCase { get; init; }

    /// <summary>
    /// Expected delivery date, in ISO 8601 date format with pattern <c>YYYY-MM-DD</c>.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("releaseDate")]
    public string? ReleaseDate { get; init; }

    /// <summary>
    /// Preparation instructions for this item. WFS currently supports LABEL and BAG (Polybagging) only.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("prepDetails")]
    public IReadOnlyList<ShipmentItemByShipmentIdPrepDetail>? PrepDetails { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ShipmentItemByShipmentId? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Msku.ValueEquals(other.Msku)
            && Fnsku.ValueEquals(other.Fnsku)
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
        hash.AddValue(Msku);
        hash.AddValue(Fnsku);
        hash.AddValue(QuantityShipped);
        hash.AddValue(QuantityReceived);
        hash.AddValue(QuantityInCase);
        hash.AddValue(ReleaseDate);
        hash.AddValue(PrepDetails);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
