using WalmartApIs.Models;

namespace WalmartApIs.Requests.ShippingTemplateApi;

/// <summary>
/// The inputs of the CreateShippingTemplate operation.
/// </summary>
public sealed record CreateShippingTemplateOperationRequest
{
    public required CreateShippingTemplateRequest Body { get; init; }
}
