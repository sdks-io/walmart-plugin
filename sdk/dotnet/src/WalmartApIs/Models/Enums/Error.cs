using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// Machine-readable code that identifies the token request error.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<Error>))]
public sealed class Error : OpenStringEnum<Error>
{
    private Error(string value) : base(value)
    {
    }

    public static readonly Error InvalidRequest = new("invalid_request");

    public static readonly Error InvalidClient = new("invalid_client");

    public static readonly Error InvalidGrant = new("invalid_grant");

    public static readonly Error UnauthorizedClient = new("unauthorized_client");

    public static readonly Error UnsupportedGrantType = new("unsupported_grant_type");

    public static readonly Error InvalidScope = new("invalid_scope");

    public static readonly Error MarketplaceAmbiguous = new("MARKETPLACE_AMBIGUOUS");

    public static readonly Error ServerError = new("server_error");

    public static readonly Error TemporarilyUnavailable = new("temporarily_unavailable");

    public TResult Match<TResult>(Func<TResult> onInvalidRequest,
        Func<TResult> onInvalidClient,
        Func<TResult> onInvalidGrant,
        Func<TResult> onUnauthorizedClient,
        Func<TResult> onUnsupportedGrantType,
        Func<TResult> onInvalidScope,
        Func<TResult> onMarketplaceAmbiguous,
        Func<TResult> onServerError,
        Func<TResult> onTemporarilyUnavailable,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == InvalidRequest => onInvalidRequest(),
            _ when this == InvalidClient => onInvalidClient(),
            _ when this == InvalidGrant => onInvalidGrant(),
            _ when this == UnauthorizedClient => onUnauthorizedClient(),
            _ when this == UnsupportedGrantType => onUnsupportedGrantType(),
            _ when this == InvalidScope => onInvalidScope(),
            _ when this == MarketplaceAmbiguous => onMarketplaceAmbiguous(),
            _ when this == ServerError => onServerError(),
            _ when this == TemporarilyUnavailable => onTemporarilyUnavailable(),
            _ => otherwise(Value)
        };

    public void Match(Action onInvalidRequest,
        Action onInvalidClient,
        Action onInvalidGrant,
        Action onUnauthorizedClient,
        Action onUnsupportedGrantType,
        Action onInvalidScope,
        Action onMarketplaceAmbiguous,
        Action onServerError,
        Action onTemporarilyUnavailable,
        Action<string> otherwise)
    {
        if (this == InvalidRequest) onInvalidRequest();
        else if (this == InvalidClient) onInvalidClient();
        else if (this == InvalidGrant) onInvalidGrant();
        else if (this == UnauthorizedClient) onUnauthorizedClient();
        else if (this == UnsupportedGrantType) onUnsupportedGrantType();
        else if (this == InvalidScope) onInvalidScope();
        else if (this == MarketplaceAmbiguous) onMarketplaceAmbiguous();
        else if (this == ServerError) onServerError();
        else if (this == TemporarilyUnavailable) onTemporarilyUnavailable();
        else otherwise(Value);
    }
}
