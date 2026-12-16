using System;
using System.Collections.Generic;
using System.Text.Json;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record Rate
{
    [JsonPropertyName("rateId")]
    public required string RateId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("carrier")]
    public required CarrierShipping Carrier
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("service")]
    public required Service Service
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Canonical monetary amount (string value + ISO 4217 currency code).
    /// </summary>
    [JsonPropertyName("totalCharge")]
    public required Money TotalCharge
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("billedWeight")]
    public Weight? BilledWeight { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("expirationTime")]
    public DateTimeOffset? ExpirationTime { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("promise")]
    public Promise? Promise { get; init; }

    /// <summary>
    /// List of label/document formats supported by this rate.
    /// Each entry shape matches industry-standard
    /// SupportedDocumentSpecification; tier-1 fidelity is
    /// sufficient for v4.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("supportedDocumentSpecifications")]
    public IReadOnlyList<IReadOnlyDictionary<string, JsonElement>>? SupportedDocumentSpecifications
    {
        get;
        init => field = value?.ToOrdinalDictionaries();
    }

    /// <summary>
    /// Value-added services available for purchase at this rate
    /// (signature, COD, dangerous goods, etc). Compressed shape;
    /// full fidelity tracked in a follow-up PR.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("availableValueAddedServices")]
    public IReadOnlyList<IReadOnlyDictionary<string, JsonElement>>? AvailableValueAddedServices
    {
        get;
        init => field = value?.ToOrdinalDictionaries();
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(Rate? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return RateId.ValueEquals(other.RateId)
            && Carrier.ValueEquals(other.Carrier)
            && Service.ValueEquals(other.Service)
            && TotalCharge.ValueEquals(other.TotalCharge)
            && BilledWeight.ValueEquals(other.BilledWeight)
            && ExpirationTime.ValueEquals(other.ExpirationTime)
            && Promise.ValueEquals(other.Promise)
            && SupportedDocumentSpecifications.ValueEquals(other.SupportedDocumentSpecifications)
            && AvailableValueAddedServices.ValueEquals(other.AvailableValueAddedServices)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(RateId);
        hash.AddValue(Carrier);
        hash.AddValue(Service);
        hash.AddValue(TotalCharge);
        hash.AddValue(BilledWeight);
        hash.AddValue(ExpirationTime);
        hash.AddValue(Promise);
        hash.AddValue(SupportedDocumentSpecifications);
        hash.AddValue(AvailableValueAddedServices);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
