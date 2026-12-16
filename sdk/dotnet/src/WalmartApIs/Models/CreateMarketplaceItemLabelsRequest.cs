using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Core.Validation.Attributes;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// The <c>createMarketplaceItemLabels</c> request.
/// </summary>
public record CreateMarketplaceItemLabelsRequest
{
    /// <summary>
    /// The height of the item label, in millimeters. Optional — Walmart uses pre-configured label templates, so a custom height is accepted for cross-marketplace spec parity but ignored during label generation.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("height")]
    [Minimum(25.0)]
    [Maximum(100.0)]
    public double? Height { get; init; }

    /// <summary>
    /// Indicates the type of print type for a given label.
    /// </summary>
    [JsonPropertyName("labelType")]
    public required CommonLabelPrintType LabelType
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// The locale code constructed from an ISO 639 language code and an ISO 3166-1 alpha-2 country code separated by an underscore. Optional; defaults to <c>en_US</c>.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("localeCode")]
    public LocaleCode? LocaleCode { get; init; } = LocaleCode.EnUs;

    /// <summary>
    /// The Walmart Marketplace ID. For a list of possible values, refer to <see href="https://developer-docs.walmart.com/seller-api/docs/marketplace-ids">Marketplace IDs</see>.
    /// </summary>
    [JsonPropertyName("marketplaceId")]
    [StringLength(20, MinimumLength = 1)]
    public required string MarketplaceId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Represents the quantity of an MSKU to print item labels for.
    /// </summary>
    [JsonPropertyName("mskuQuantities")]
    [MinLength(1)]
    [MaxLength(100)]
    public required IReadOnlyList<CommonMskuQuantity> MskuQuantities
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// The page type to use to print the labels.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("pageType")]
    public CommonItemLabelPageType? PageType { get; init; }

    /// <summary>
    /// The width of the item label, in millimeters. Optional — Walmart uses pre-configured label templates, so a custom width is accepted for cross-marketplace spec parity but ignored during label generation.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("width")]
    [Minimum(25.0)]
    [Maximum(100.0)]
    public double? Width { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CreateMarketplaceItemLabelsRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Height.ValueEquals(other.Height)
            && LabelType.ValueEquals(other.LabelType)
            && LocaleCode.ValueEquals(other.LocaleCode)
            && MarketplaceId.ValueEquals(other.MarketplaceId)
            && MskuQuantities.ValueEquals(other.MskuQuantities)
            && PageType.ValueEquals(other.PageType)
            && Width.ValueEquals(other.Width)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Height);
        hash.AddValue(LabelType);
        hash.AddValue(LocaleCode);
        hash.AddValue(MarketplaceId);
        hash.AddValue(MskuQuantities);
        hash.AddValue(PageType);
        hash.AddValue(Width);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
