using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record UpdateSupplySourceRequest
{
    /// <summary>
    /// Updated name.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("supplySourceCode")]
    public string? SupplySourceCode { get; init; }

    /// <summary>
    /// Updated custom node identifier.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("alias")]
    public string? Alias { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("nodeType")]
    public string? NodeType { get; init; }

    /// <summary>
    /// Updated status of the supply source. Known values: ACTIVE, INACTIVE. Toggling this is how an FC is deactivated; there is no archived state today. No enum declared -- see the note on SupplySource.status.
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
