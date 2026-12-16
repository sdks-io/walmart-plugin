using WalmartApIs.Servers;

namespace WalmartApIs;

public class ServerOptions
{
    public DefaultOptions Default { get; set; } = new();
    public SecondaryOptions Secondary { get; set; } = new();
    public AuthServerOptions AuthServer { get; set; } = new();
    public DefaultCatalogItemsOptions DefaultCatalogItems { get; set; } = new();
    public SecondaryCatalogItemsOptions SecondaryCatalogItems { get; set; } = new();
    public AccessTokenServerOptions AccessTokenServer { get; set; } = new();
}
