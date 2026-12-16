using System;
using System.Collections.Generic;
using System.Text.Json;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Request parameters for one <c>getItemOffers</c> operation in the batch.
/// </summary>
public record ItemOffersRequest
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
    /// Walmart Item ID that identifies the requested item.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("walmartItemId")]
    public string? WalmartItemId { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ItemOffersRequest? other)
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
            && WalmartItemId.ValueEquals(other.WalmartItemId)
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
        hash.AddValue(WalmartItemId);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
