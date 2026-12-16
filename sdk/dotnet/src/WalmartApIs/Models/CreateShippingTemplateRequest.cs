using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record CreateShippingTemplateRequest
{
    /// <summary>
    /// Name of the shipping template.
    /// </summary>
    [JsonPropertyName("name")]
    public required string Name
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Type of shipping template. Known values today: DEFAULT, CUSTOM, DELIVERR, PROMISE_OPTIMIZATION, SHIPBOB. Sellers cannot create a DEFAULT template (create returns 400): DEFAULT templates are system-created when the first fulfillment center of a country is created. Sellers can modify an existing DEFAULT template through the update operation.
    /// </summary>
    [JsonPropertyName("type")]
    public required string Type
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Rate model used to calculate shipping charges. Known values today: PER_SHIPMENT_PRICING, TIERED_PRICING.
    /// </summary>
    [JsonPropertyName("rateModelType")]
    public required string RateModelType
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Status of the shipping template. Known values today: ACTIVE, INACTIVE.
    /// </summary>
    [JsonPropertyName("status")]
    public required string Status
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Shipping type of the template. Known values today: INTERNATIONAL, or an empty string for a domestic template.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shippingType")]
    public string? ShippingType { get; init; }

    /// <summary>
    /// Ship methods offered by this template.
    /// </summary>
    [JsonPropertyName("shippingMethods")]
    public required IReadOnlyList<ShippingMethodRequest> ShippingMethods
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CreateShippingTemplateRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Name.ValueEquals(other.Name)
            && Type.ValueEquals(other.Type)
            && RateModelType.ValueEquals(other.RateModelType)
            && Status.ValueEquals(other.Status)
            && ShippingType.ValueEquals(other.ShippingType)
            && ShippingMethods.ValueEquals(other.ShippingMethods)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Name);
        hash.AddValue(Type);
        hash.AddValue(RateModelType);
        hash.AddValue(Status);
        hash.AddValue(ShippingType);
        hash.AddValue(ShippingMethods);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
