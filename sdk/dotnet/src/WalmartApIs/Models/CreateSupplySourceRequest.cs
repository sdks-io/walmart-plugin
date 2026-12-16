using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record CreateSupplySourceRequest
{
    /// <summary>
    /// Human-readable name for the new supply source.
    /// </summary>
    [JsonPropertyName("supplySourceCode")]
    public required string SupplySourceCode
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Custom node identifier.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("alias")]
    public string? Alias { get; init; }

    /// <summary>
    /// Type of node (e.g. ThreePL, DropShip).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("nodeType")]
    public string? NodeType { get; init; }

    /// <summary>
    /// Initial status of the supply source. Known values: ACTIVE, INACTIVE. No enum declared -- see the note on SupplySource.status.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("status")]
    public string? Status { get; init; }

    /// <summary>
    /// A postal address. Canonical shared shape -- see com.walmart.seller.core.model.Address's Javadoc (seller-api-core) for the full rationale and per-field examples.
    /// </summary>
    [JsonPropertyName("address")]
    public required AddressShippingManagement Address
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Operating settings for the supply source — time zone and the processing calendar.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("configuration")]
    public SupplySourceConfiguration? Configuration { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
