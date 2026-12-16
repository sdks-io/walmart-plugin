namespace WalmartApIs.Requests.ProductTypeDefinitions;

/// <summary>
/// The inputs of the GetTaxonomy operation.
/// </summary>
public sealed record GetTaxonomyRequest
{
    /// <summary>
    /// Scope the response to one category (matches <c>TaxonomyCategory.category</c>).
    /// </summary>
    public string? Category { get; init; }

    public string Locale { get; init; } = "en_US";
}
