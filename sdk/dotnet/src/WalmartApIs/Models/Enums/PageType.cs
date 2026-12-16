using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

[JsonConverter(typeof(StringEnumConverter<PageType>))]
public sealed class PageType : OpenStringEnum<PageType>
{
    private PageType(string value) : base(value)
    {
    }

    public static readonly PageType PackageLabel4X6 = new("PackageLabel_4x6");

    public static readonly PageType PackageLabel4X3 = new("PackageLabel_4x3");

    public static readonly PageType PackageLabelThermal = new("PackageLabel_Thermal");

    public TResult Match<TResult>(Func<TResult> onPackageLabel4X6,
        Func<TResult> onPackageLabel4X3,
        Func<TResult> onPackageLabelThermal,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == PackageLabel4X6 => onPackageLabel4X6(),
            _ when this == PackageLabel4X3 => onPackageLabel4X3(),
            _ when this == PackageLabelThermal => onPackageLabelThermal(),
            _ => otherwise(Value)
        };

    public void Match(Action onPackageLabel4X6,
        Action onPackageLabel4X3,
        Action onPackageLabelThermal,
        Action<string> otherwise)
    {
        if (this == PackageLabel4X6) onPackageLabel4X6();
        else if (this == PackageLabel4X3) onPackageLabel4X3();
        else if (this == PackageLabelThermal) onPackageLabelThermal();
        else otherwise(Value);
    }
}
