using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

[JsonConverter(typeof(StringEnumConverter<SortBy>))]
public sealed class SortBy : OpenStringEnum<SortBy>
{
    private SortBy(string value) : base(value)
    {
    }

    public static readonly SortBy NumReviews = new("num_reviews");

    public static readonly SortBy CustomerRating = new("customerRating");

    public static readonly SortBy LifecycleStatus = new("lifecycleStatus");

    public static readonly SortBy PublishedStatus = new("publishedStatus");

    public static readonly SortBy UnpublishedReasons = new("unpublishedReasons");

    public static readonly SortBy InventoryStatus = new("inventoryStatus");

    public TResult Match<TResult>(Func<TResult> onNumReviews,
        Func<TResult> onCustomerRating,
        Func<TResult> onLifecycleStatus,
        Func<TResult> onPublishedStatus,
        Func<TResult> onUnpublishedReasons,
        Func<TResult> onInventoryStatus,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == NumReviews => onNumReviews(),
            _ when this == CustomerRating => onCustomerRating(),
            _ when this == LifecycleStatus => onLifecycleStatus(),
            _ when this == PublishedStatus => onPublishedStatus(),
            _ when this == UnpublishedReasons => onUnpublishedReasons(),
            _ when this == InventoryStatus => onInventoryStatus(),
            _ => otherwise(Value)
        };

    public void Match(Action onNumReviews,
        Action onCustomerRating,
        Action onLifecycleStatus,
        Action onPublishedStatus,
        Action onUnpublishedReasons,
        Action onInventoryStatus,
        Action<string> otherwise)
    {
        if (this == NumReviews) onNumReviews();
        else if (this == CustomerRating) onCustomerRating();
        else if (this == LifecycleStatus) onLifecycleStatus();
        else if (this == PublishedStatus) onPublishedStatus();
        else if (this == UnpublishedReasons) onUnpublishedReasons();
        else if (this == InventoryStatus) onInventoryStatus();
        else otherwise(Value);
    }
}
