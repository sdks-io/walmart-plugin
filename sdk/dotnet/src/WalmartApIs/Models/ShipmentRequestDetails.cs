using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record ShipmentRequestDetails
{
    /// <summary>
    /// Walmart Purchase Order ID
    /// </summary>
    [JsonPropertyName("purchaseOrderId")]
    public required string PurchaseOrderId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("sellerOrderId")]
    public string? SellerOrderId { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("itemList")]
    public IReadOnlyList<ItemMerchantFulfillmentSellerFulfilledLabels>? ItemList { get; init; }

    [JsonPropertyName("shipFromAddress")]
    public required AddressMerchantFulfillmentSellerFulfilledLabels ShipFromAddress
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("shipToAddress")]
    public required AddressMerchantFulfillmentSellerFulfilledLabels ShipToAddress
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("packageDimensions")]
    public required PackageDimensions PackageDimensions
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("weight")]
    public required Weight Weight
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("shipDate")]
    public required DateTimeOffset ShipDate { get; init; }

    [JsonPropertyName("shippingServiceOptions")]
    public required ShippingServiceOptions ShippingServiceOptions
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ShipmentRequestDetails? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return PurchaseOrderId.ValueEquals(other.PurchaseOrderId)
            && SellerOrderId.ValueEquals(other.SellerOrderId)
            && ItemList.ValueEquals(other.ItemList)
            && ShipFromAddress.ValueEquals(other.ShipFromAddress)
            && ShipToAddress.ValueEquals(other.ShipToAddress)
            && PackageDimensions.ValueEquals(other.PackageDimensions)
            && Weight.ValueEquals(other.Weight)
            && ShipDate.ValueEquals(other.ShipDate)
            && ShippingServiceOptions.ValueEquals(other.ShippingServiceOptions)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(PurchaseOrderId);
        hash.AddValue(SellerOrderId);
        hash.AddValue(ItemList);
        hash.AddValue(ShipFromAddress);
        hash.AddValue(ShipToAddress);
        hash.AddValue(PackageDimensions);
        hash.AddValue(Weight);
        hash.AddValue(ShipDate);
        hash.AddValue(ShippingServiceOptions);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
