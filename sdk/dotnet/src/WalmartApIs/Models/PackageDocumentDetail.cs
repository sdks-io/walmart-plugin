using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Core.Validation;
using WalmartApIs.Core.Validation.Attributes;

namespace WalmartApIs.Models;

public record PackageDocumentDetail
{
    [JsonPropertyName("packageClientReferenceId")]
    public required string PackageClientReferenceId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("packageDocuments")]
    public required IReadOnlyList<PackageDocument> PackageDocuments
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("trackingId")]
    public string? TrackingId { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("carrier")]
    public CarrierShipping? Carrier { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("service")]
    public Service? Service { get; init; }

    /// <summary>
    /// Carrier-hosted tracking page URL for this package, when the
    /// carrier/upstream provides one. Absent for carriers
    /// or upstream responses that don't surface a tracking URL.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("trackingUrl")]
    [Format(FormatKind.Uri)]
    public string? TrackingUrl { get; init; }

    /// <summary>
    /// Canonical monetary amount (string value + ISO 4217 currency code).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("actualCharge")]
    public Money? ActualCharge { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(PackageDocumentDetail? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return PackageClientReferenceId.ValueEquals(other.PackageClientReferenceId)
            && PackageDocuments.ValueEquals(other.PackageDocuments)
            && TrackingId.ValueEquals(other.TrackingId)
            && Carrier.ValueEquals(other.Carrier)
            && Service.ValueEquals(other.Service)
            && TrackingUrl.ValueEquals(other.TrackingUrl)
            && ActualCharge.ValueEquals(other.ActualCharge)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(PackageClientReferenceId);
        hash.AddValue(PackageDocuments);
        hash.AddValue(TrackingId);
        hash.AddValue(Carrier);
        hash.AddValue(Service);
        hash.AddValue(TrackingUrl);
        hash.AddValue(ActualCharge);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
