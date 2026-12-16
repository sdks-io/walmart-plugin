using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

public record Shipment
{
    [JsonPropertyName("shipmentId")]
    public required string ShipmentId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("orderId")]
    public string? OrderId { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("sellerOrderId")]
    public string? SellerOrderId { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("itemList")]
    public IReadOnlyList<ItemMerchantFulfillmentSellerFulfilledLabels>? ItemList { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shipFromAddress")]
    public AddressMerchantFulfillmentSellerFulfilledLabels? ShipFromAddress { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shipToAddress")]
    public AddressMerchantFulfillmentSellerFulfilledLabels? ShipToAddress { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("packageDimensions")]
    public PackageDimensions? PackageDimensions { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("weight")]
    public Weight? Weight { get; init; }

    /// <summary>
    /// Canonical monetary amount (string value + ISO 4217 currency code).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("insurance")]
    public Money? Insurance { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shippingService")]
    public ShippingService? ShippingService { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("label")]
    public Label? Label { get; init; }

    [JsonPropertyName("shipmentStatus")]
    public required ShipmentStatusMerchantFulfillmentSellerFulfilledLabels ShipmentStatus
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("createdDate")]
    public DateTimeOffset? CreatedDate { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("lastUpdatedDate")]
    public DateTimeOffset? LastUpdatedDate { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(Shipment? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return ShipmentId.ValueEquals(other.ShipmentId)
            && OrderId.ValueEquals(other.OrderId)
            && SellerOrderId.ValueEquals(other.SellerOrderId)
            && ItemList.ValueEquals(other.ItemList)
            && ShipFromAddress.ValueEquals(other.ShipFromAddress)
            && ShipToAddress.ValueEquals(other.ShipToAddress)
            && PackageDimensions.ValueEquals(other.PackageDimensions)
            && Weight.ValueEquals(other.Weight)
            && Insurance.ValueEquals(other.Insurance)
            && ShippingService.ValueEquals(other.ShippingService)
            && Label.ValueEquals(other.Label)
            && ShipmentStatus.ValueEquals(other.ShipmentStatus)
            && CreatedDate.ValueEquals(other.CreatedDate)
            && LastUpdatedDate.ValueEquals(other.LastUpdatedDate)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(ShipmentId);
        hash.AddValue(OrderId);
        hash.AddValue(SellerOrderId);
        hash.AddValue(ItemList);
        hash.AddValue(ShipFromAddress);
        hash.AddValue(ShipToAddress);
        hash.AddValue(PackageDimensions);
        hash.AddValue(Weight);
        hash.AddValue(Insurance);
        hash.AddValue(ShippingService);
        hash.AddValue(Label);
        hash.AddValue(ShipmentStatus);
        hash.AddValue(CreatedDate);
        hash.AddValue(LastUpdatedDate);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
