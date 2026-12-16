using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Core.Validation.Attributes;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Physical dimensions and weight of a package.
/// </summary>
public record PackageDimensionsOrders
{
    /// <summary>
    /// Length of the package, in the unit specified by <c>dimensionUnit</c>.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("length")]
    [Minimum(0.0)]
    public double? Length { get; init; }

    /// <summary>
    /// Width of the package, in the unit specified by <c>dimensionUnit</c>.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("width")]
    [Minimum(0.0)]
    public double? Width { get; init; }

    /// <summary>
    /// Height of the package, in the unit specified by <c>dimensionUnit</c>.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("height")]
    [Minimum(0.0)]
    public double? Height { get; init; }

    /// <summary>
    /// Unit used for package length, width, and height. Default: <c>IN</c>.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("dimensionUnit")]
    public DimensionUnit? DimensionUnit { get; init; } = DimensionUnit.In;

    /// <summary>
    /// Weight of the package, in the unit specified by <c>weightUnit</c>.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("weight")]
    [Minimum(0.0)]
    public double? Weight { get; init; }

    /// <summary>
    /// Unit used for package weight.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("weightUnit")]
    public WeightUnit? WeightUnit { get; init; } = WeightUnit.Lb;

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
