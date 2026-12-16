using System;
using System.Collections.Generic;
using System.Text.Json;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Request parameters for one <c>getListingOffers</c> operation in the batch.
/// </summary>
public record ListingOffersRequest
{
    /// <summary>
    /// Resource path of the operation being called in the batch, without query parameters.
    /// </summary>
    [JsonPropertyName("uri")]
    public required string Uri
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// HTTP method used for the individual API request in the batch.
    /// </summary>
    [JsonPropertyName("method")]
    public required HttpMethodEnum Method
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Additional HTTP headers to send with an individual batch request.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("headers")]
    public IReadOnlyDictionary<string, JsonElement>? Headers
    {
        get;
        init => field = value?.ToOrdinalDictionary();
    }

    /// <summary>
    /// Indicates the item condition. Possible values are <c>New</c>, <c>Restored</c>, and <c>Pre-Owned</c>.
    /// </summary>
    [JsonPropertyName("ItemCondition")]
    public required ConditionTypeProductPricing ItemCondition
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Indicates whether to request <c>Consumer</c> or <c>Business</c> offers. The default is <c>Consumer</c>.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("CustomerType")]
    public CustomerType? CustomerType { get; init; }

    /// <summary>
    /// Seller stock keeping unit (SKU) that identifies the item.
    /// </summary>
    [JsonPropertyName("SellerSKU")]
    public required string SellerSku
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ListingOffersRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Uri.ValueEquals(other.Uri)
            && Method.ValueEquals(other.Method)
            && Headers.ValueEquals(other.Headers)
            && ItemCondition.ValueEquals(other.ItemCondition)
            && CustomerType.ValueEquals(other.CustomerType)
            && SellerSku.ValueEquals(other.SellerSku)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Uri);
        hash.AddValue(Method);
        hash.AddValue(Headers);
        hash.AddValue(ItemCondition);
        hash.AddValue(CustomerType);
        hash.AddValue(SellerSku);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
