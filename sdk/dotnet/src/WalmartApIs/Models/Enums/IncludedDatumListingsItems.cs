using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

[JsonConverter(typeof(StringEnumConverter<IncludedDatumListingsItems>))]
public sealed class IncludedDatumListingsItems : OpenStringEnum<IncludedDatumListingsItems>
{
    private IncludedDatumListingsItems(string value) : base(value)
    {
    }

    public static readonly IncludedDatumListingsItems Summaries = new("summaries");

    public static readonly IncludedDatumListingsItems Attributes = new("attributes");

    public static readonly IncludedDatumListingsItems Issues = new("issues");

    public static readonly IncludedDatumListingsItems Offers = new("offers");

    public static readonly IncludedDatumListingsItems FulfillmentAvailability = new("fulfillmentAvailability");

    public static readonly IncludedDatumListingsItems Procurement = new("procurement");

    public TResult Match<TResult>(Func<TResult> onSummaries,
        Func<TResult> onAttributes,
        Func<TResult> onIssues,
        Func<TResult> onOffers,
        Func<TResult> onFulfillmentAvailability,
        Func<TResult> onProcurement,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == Summaries => onSummaries(),
            _ when this == Attributes => onAttributes(),
            _ when this == Issues => onIssues(),
            _ when this == Offers => onOffers(),
            _ when this == FulfillmentAvailability => onFulfillmentAvailability(),
            _ when this == Procurement => onProcurement(),
            _ => otherwise(Value)
        };

    public void Match(Action onSummaries,
        Action onAttributes,
        Action onIssues,
        Action onOffers,
        Action onFulfillmentAvailability,
        Action onProcurement,
        Action<string> otherwise)
    {
        if (this == Summaries) onSummaries();
        else if (this == Attributes) onAttributes();
        else if (this == Issues) onIssues();
        else if (this == Offers) onOffers();
        else if (this == FulfillmentAvailability) onFulfillmentAvailability();
        else if (this == Procurement) onProcurement();
        else otherwise(Value);
    }
}
