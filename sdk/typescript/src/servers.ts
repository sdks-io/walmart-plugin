import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  secondary: (subPath: string) => UrlTemplate;
  authServer: (subPath: string) => UrlTemplate;
  defaultCatalogItems: (subPath: string) => UrlTemplate;
  secondaryCatalogItems: (subPath: string) => UrlTemplate;
  accessTokenServer: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: { baseUrl: s.of(s.defaulted(s.string(), "https://marketplace.walmart.com/seller")) },
  secondary: { baseUrl: s.of(s.defaulted(s.string(), "https://sandbox.marketplace.walmart.com/seller")) },
  authServer: { baseUrl: s.of(s.defaulted(s.string(), "https://login.account.wal-mart.com")) },
  defaultCatalogItems: {
    baseUrl: s.of(s.defaulted(s.string(), "https://marketplace.walmart.com/seller/v1")),
  },
  secondaryCatalogItems: {
    baseUrl: s.of(s.defaulted(s.string(), "https://sandbox.marketplace.walmart.com/seller/v1")),
  },
  accessTokenServer: {
    baseUrl: s.of(s.defaulted(s.string(), "https://marketplace.walmart.com/seller/v4/auth")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    secondary: resolveBaseUrl(secondaryServer(options)),
    authServer: resolveBaseUrl(authServerServer(options)),
    defaultCatalogItems: resolveBaseUrl(defaultCatalogItemsServer(options)),
    secondaryCatalogItems: resolveBaseUrl(secondaryCatalogItemsServer(options)),
    accessTokenServer: resolveBaseUrl(accessTokenServerServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    secondary: (subPath) => ({ baseUrl: base.secondary, subPath }),
    authServer: (subPath) => ({ baseUrl: base.authServer, subPath }),
    defaultCatalogItems: (subPath) => ({ baseUrl: base.defaultCatalogItems, subPath }),
    secondaryCatalogItems: (subPath) => ({ baseUrl: base.secondaryCatalogItems, subPath }),
    accessTokenServer: (subPath) => ({ baseUrl: base.accessTokenServer, subPath }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return { baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl) };
}

function secondaryServer(options: ClientOptions): ServerBase {
  return { baseUrl: serverSchemas.secondary.baseUrl.decode(options.serverOptions?.secondary?.baseUrl) };
}

function authServerServer(options: ClientOptions): ServerBase {
  return { baseUrl: serverSchemas.authServer.baseUrl.decode(options.serverOptions?.authServer?.baseUrl) };
}

function defaultCatalogItemsServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultCatalogItems.baseUrl.decode(
      options.serverOptions?.defaultCatalogItems?.baseUrl,
    ),
  };
}

function secondaryCatalogItemsServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.secondaryCatalogItems.baseUrl.decode(
      options.serverOptions?.secondaryCatalogItems?.baseUrl,
    ),
  };
}

function accessTokenServerServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.accessTokenServer.baseUrl.decode(
      options.serverOptions?.accessTokenServer?.baseUrl,
    ),
  };
}
