using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Country the template applies to (international templates). Response only. The fulfillment center IDs that AFS also carries here are deliberately not exposed -- see the OPEN DISCUSSION note above <c>ShippingTemplate</c>.
/// </summary>
public record FcDetails
{
    /// <summary>
    /// Country name. Examples: India, China, HongKong.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("countryName")]
    public string? CountryName { get; init; }

    /// <summary>
    /// ISO country code. Examples: IN, CN, HK, US.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("isoCountryCode")]
    public string? IsoCountryCode { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
