using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record ShippingTemplate
{
    /// <summary>
    /// Unique identifier of the shipping template.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shippingTemplateId")]
    public string? ShippingTemplateId { get; init; }

    /// <summary>
    /// Name of the shipping template.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("name")]
    public string? Name { get; init; }

    /// <summary>
    /// Type of shipping template. Known values today: DEFAULT, CUSTOM, DELIVERR, PROMISE_OPTIMIZATION, SHIPBOB.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("type")]
    public string? Type { get; init; }

    /// <summary>
    /// Rate model used to calculate shipping charges. Known values today: PER_SHIPMENT_PRICING, TIERED_PRICING.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("rateModelType")]
    public string? RateModelType { get; init; }

    /// <summary>
    /// Status of the shipping template. Known values today: ACTIVE, INACTIVE.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("status")]
    public string? Status { get; init; }

    /// <summary>
    /// Shipping type of the template. Known values today: INTERNATIONAL, or an empty string for a domestic template.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shippingType")]
    public string? ShippingType { get; init; }

    /// <summary>
    /// Country the template applies to (international templates). Response only. The fulfillment center IDs that AFS also carries here are deliberately not exposed -- see the OPEN DISCUSSION note above <c>ShippingTemplate</c>.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("fcDetails")]
    public FcDetails? FcDetails { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shippingMethods")]
    public IReadOnlyList<ShippingMethod>? ShippingMethods { get; init; }

    /// <summary>
    /// User that created the template.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("createdBy")]
    public string? CreatedBy { get; init; }

    /// <summary>
    /// User that last modified the template.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("modifiedBy")]
    public string? ModifiedBy { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ShippingTemplate? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return ShippingTemplateId.ValueEquals(other.ShippingTemplateId)
            && Name.ValueEquals(other.Name)
            && Type.ValueEquals(other.Type)
            && RateModelType.ValueEquals(other.RateModelType)
            && Status.ValueEquals(other.Status)
            && ShippingType.ValueEquals(other.ShippingType)
            && FcDetails.ValueEquals(other.FcDetails)
            && ShippingMethods.ValueEquals(other.ShippingMethods)
            && CreatedBy.ValueEquals(other.CreatedBy)
            && ModifiedBy.ValueEquals(other.ModifiedBy)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(ShippingTemplateId);
        hash.AddValue(Name);
        hash.AddValue(Type);
        hash.AddValue(RateModelType);
        hash.AddValue(Status);
        hash.AddValue(ShippingType);
        hash.AddValue(FcDetails);
        hash.AddValue(ShippingMethods);
        hash.AddValue(CreatedBy);
        hash.AddValue(ModifiedBy);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
