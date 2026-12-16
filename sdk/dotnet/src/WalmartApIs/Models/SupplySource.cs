using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record SupplySource
{
    /// <summary>
    /// Unique identifier for the supply source.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("supplySourceId")]
    public string? SupplySourceId { get; init; }

    /// <summary>
    /// Human-readable code for the supply source.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("supplySourceCode")]
    public string? SupplySourceCode { get; init; }

    /// <summary>
    /// Custom alias for the supply source.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("alias")]
    public string? Alias { get; init; }

    /// <summary>
    /// Type of node. Known values today: PHYSICAL, VIRTUAL, 3PL.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("nodeType")]
    public string? NodeType { get; init; }

    /// <summary>
    /// Current status of the supply source. Known values today: ACTIVE, INACTIVE.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("status")]
    public string? Status { get; init; }

    /// <summary>
    /// A postal address. Canonical shared shape -- see com.walmart.seller.core.model.Address's Javadoc (seller-api-core) for the full rationale and per-field examples.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("address")]
    public AddressShippingManagement? Address { get; init; }

    /// <summary>
    /// Operating settings for the supply source — time zone and the processing calendar.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("configuration")]
    public SupplySourceConfiguration? Configuration { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
