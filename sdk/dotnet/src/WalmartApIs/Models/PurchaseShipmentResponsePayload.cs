using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record PurchaseShipmentResponsePayload
{
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shipmentId")]
    public string? ShipmentId { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("packageDocumentDetails")]
    public IReadOnlyList<PackageDocumentDetail>? PackageDocumentDetails { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("promise")]
    public Promise? Promise { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(PurchaseShipmentResponsePayload? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return ShipmentId.ValueEquals(other.ShipmentId)
            && PackageDocumentDetails.ValueEquals(other.PackageDocumentDetails)
            && Promise.ValueEquals(other.Promise)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(ShipmentId);
        hash.AddValue(PackageDocumentDetails);
        hash.AddValue(Promise);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
