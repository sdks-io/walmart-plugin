using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Core.Validation.Attributes;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Age and identity verification requirements associated with an order.
/// </summary>
public record RegulatedInfo
{
    /// <summary>
    /// Category of regulation associated with the order. <c>NOT_REGULATED</c> indicates that no regulated
    /// category has been identified.
    /// </summary>
    [JsonPropertyName("regulatedCategory")]
    public required RegulatedCategory RegulatedCategory
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Identification method required at delivery. <c>NONE</c> indicates no verification method.
    /// </summary>
    [JsonPropertyName("requiredVerificationMethod")]
    public required RequiredVerificationMethod RequiredVerificationMethod
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Minimum buyer age, in years, required for the order. For example, 21 for alcohol. Zero indicates no age requirement.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("requiredAgeMinimum")]
    [Minimum(0)]
    [Maximum(120)]
    public int? RequiredAgeMinimum { get; init; }

    /// <summary>
    /// Indicates whether a signature is required at delivery.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("signatureRequired")]
    public bool? SignatureRequired { get; init; }

    /// <summary>
    /// Indicates whether the buyer’s date of birth must be collected or verified.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("buyerDateOfBirthRequired")]
    public bool? BuyerDateOfBirthRequired { get; init; }

    /// <summary>
    /// Value-added services associated with an order containing regulated items,
    /// such as adult-signature delivery. Empty when no additional services apply.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("valueAddedServices")]
    public IReadOnlyList<ValueAddedService>? ValueAddedServices { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(RegulatedInfo? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return RegulatedCategory.ValueEquals(other.RegulatedCategory)
            && RequiredVerificationMethod.ValueEquals(other.RequiredVerificationMethod)
            && RequiredAgeMinimum.ValueEquals(other.RequiredAgeMinimum)
            && SignatureRequired.ValueEquals(other.SignatureRequired)
            && BuyerDateOfBirthRequired.ValueEquals(other.BuyerDateOfBirthRequired)
            && ValueAddedServices.ValueEquals(other.ValueAddedServices)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(RegulatedCategory);
        hash.AddValue(RequiredVerificationMethod);
        hash.AddValue(RequiredAgeMinimum);
        hash.AddValue(SignatureRequired);
        hash.AddValue(BuyerDateOfBirthRequired);
        hash.AddValue(ValueAddedServices);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
