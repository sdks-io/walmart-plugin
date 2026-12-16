using WalmartApIs.Models;

namespace WalmartApIs.Requests.ShippingTemplateApi;

/// <summary>
/// The inputs of the UpdateShippingTemplate operation.
/// </summary>
public sealed record UpdateShippingTemplateRequest
{
    /// <summary>
    /// The unique identifier of the shipping template to update.
    /// </summary>
    public required string ShippingTemplateId { get; init; }

    public required CreateShippingTemplateRequest Body { get; init; }
}
