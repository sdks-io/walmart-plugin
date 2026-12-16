from __future__ import annotations

from typing import TypeAlias

from pydantic import BaseModel, ConfigDict, Field
from typing_extensions import NotRequired, TypedDict

from ..core import UrlTemplate


class DefaultConfig(BaseModel):
    model_config = ConfigDict(frozen=True, extra="forbid")
    base_url: str = "https://marketplace.walmart.com/seller"

    def resolve(self, path: str) -> UrlTemplate:
        return UrlTemplate(base_url=self.base_url, path=path)


class DefaultConfigDict(TypedDict):
    base_url: NotRequired[str]


class SecondaryConfig(BaseModel):
    model_config = ConfigDict(frozen=True, extra="forbid")
    base_url: str = "https://sandbox.marketplace.walmart.com/seller"

    def resolve(self, path: str) -> UrlTemplate:
        return UrlTemplate(base_url=self.base_url, path=path)


class SecondaryConfigDict(TypedDict):
    base_url: NotRequired[str]


class AuthServerConfig(BaseModel):
    model_config = ConfigDict(frozen=True, extra="forbid")
    base_url: str = "https://login.account.wal-mart.com"

    def resolve(self, path: str) -> UrlTemplate:
        return UrlTemplate(base_url=self.base_url, path=path)


class AuthServerConfigDict(TypedDict):
    base_url: NotRequired[str]


class DefaultCatalogItemsConfig(BaseModel):
    model_config = ConfigDict(frozen=True, extra="forbid")
    base_url: str = "https://marketplace.walmart.com/seller/v1"

    def resolve(self, path: str) -> UrlTemplate:
        return UrlTemplate(base_url=self.base_url, path=path)


class DefaultCatalogItemsConfigDict(TypedDict):
    base_url: NotRequired[str]


class SecondaryCatalogItemsConfig(BaseModel):
    model_config = ConfigDict(frozen=True, extra="forbid")
    base_url: str = "https://sandbox.marketplace.walmart.com/seller/v1"

    def resolve(self, path: str) -> UrlTemplate:
        return UrlTemplate(base_url=self.base_url, path=path)


class SecondaryCatalogItemsConfigDict(TypedDict):
    base_url: NotRequired[str]


class AccessTokenServerConfig(BaseModel):
    model_config = ConfigDict(frozen=True, extra="forbid")
    base_url: str = "https://marketplace.walmart.com/seller/v4/auth"

    def resolve(self, path: str) -> UrlTemplate:
        return UrlTemplate(base_url=self.base_url, path=path)


class AccessTokenServerConfigDict(TypedDict):
    base_url: NotRequired[str]


class ServerConfig(BaseModel):
    model_config = ConfigDict(frozen=True, extra="forbid")
    default: DefaultConfig = Field(default_factory=DefaultConfig)
    secondary: SecondaryConfig = Field(default_factory=SecondaryConfig)
    auth_server: AuthServerConfig = Field(default_factory=AuthServerConfig)
    default_catalog_items: DefaultCatalogItemsConfig = Field(default_factory=DefaultCatalogItemsConfig)
    secondary_catalog_items: SecondaryCatalogItemsConfig = Field(default_factory=SecondaryCatalogItemsConfig)
    access_token_server: AccessTokenServerConfig = Field(default_factory=AccessTokenServerConfig)

    @classmethod
    def coerce(cls, value: ServerConfigOrDict | None) -> ServerConfig:
        if isinstance(value, cls):
            return value
        return cls.model_validate(value if value is not None else {})


class ServerConfigDict(TypedDict):
    default: NotRequired[DefaultConfigDict]
    secondary: NotRequired[SecondaryConfigDict]
    auth_server: NotRequired[AuthServerConfigDict]
    default_catalog_items: NotRequired[DefaultCatalogItemsConfigDict]
    secondary_catalog_items: NotRequired[SecondaryCatalogItemsConfigDict]
    access_token_server: NotRequired[AccessTokenServerConfigDict]


ServerConfigOrDict: TypeAlias = ServerConfig | ServerConfigDict
