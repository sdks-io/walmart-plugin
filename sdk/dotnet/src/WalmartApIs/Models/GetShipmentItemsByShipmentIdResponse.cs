using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// The <c>getShipmentItemsByShipmentId</c> response . <c>pagination.nextToken</c> is sourced directly from upstream Inbound Order Workflow's <c>NextToken</c> field (unlike most other list operations in this API, which already use a lowercase <c>nextToken</c> upstream) -- pass it back as the <c>paginationToken</c> query parameter to fetch the next page.
/// </summary>
public record GetShipmentItemsByShipmentIdResponse
{
    /// <summary>
    /// The items in the confirmed shipment.
    /// </summary>
    [JsonPropertyName("items")]
    public required IReadOnlyList<ShipmentItemByShipmentId> Items
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Contains tokens to fetch from a certain page.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("pagination")]
    public CommonPagination? Pagination { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(GetShipmentItemsByShipmentIdResponse? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Items.ValueEquals(other.Items)
            && Pagination.ValueEquals(other.Pagination)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Items);
        hash.AddValue(Pagination);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
