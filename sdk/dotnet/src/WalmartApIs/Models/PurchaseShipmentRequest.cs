using System;
using System.Collections.Generic;
using System.Text.Json;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record PurchaseShipmentRequest
{
    /// <summary>
    /// requestToken returned by the prior getRates response.
    /// </summary>
    [JsonPropertyName("requestToken")]
    public required string RequestToken
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// The chosen rateId from the getRates response.
    /// </summary>
    [JsonPropertyName("rateId")]
    public required string RateId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("requestedDocumentSpecification")]
    public required RequestedDocumentSpecification RequestedDocumentSpecification
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("requestedValueAddedServices")]
    public IReadOnlyList<RequestedValueAddedService>? RequestedValueAddedServices { get; init; }

    /// <summary>
    /// Carrier/service-specific inputs validated against the schema
    /// returned by getAdditionalInputs.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("additionalInputs")]
    public IReadOnlyDictionary<string, JsonElement>? AdditionalInputs
    {
        get;
        init => field = value?.ToOrdinalDictionary();
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(PurchaseShipmentRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return RequestToken.ValueEquals(other.RequestToken)
            && RateId.ValueEquals(other.RateId)
            && RequestedDocumentSpecification.ValueEquals(other.RequestedDocumentSpecification)
            && RequestedValueAddedServices.ValueEquals(other.RequestedValueAddedServices)
            && AdditionalInputs.ValueEquals(other.AdditionalInputs)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(RequestToken);
        hash.AddValue(RateId);
        hash.AddValue(RequestedDocumentSpecification);
        hash.AddValue(RequestedValueAddedServices);
        hash.AddValue(AdditionalInputs);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
