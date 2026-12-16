from __future__ import annotations

from pydantic import Field
from typing_extensions import TypedDict

from ..core import SdkBaseModel
from .shipping_configuration_request import ShippingConfigurationRequest, ShippingConfigurationRequestDict


class ShippingMethodRequest(SdkBaseModel):
    ship_method: str = Field(alias="shipMethod")
    """Ship method. Known values today: VALUE, STANDARD, THREE_DAY, TWO_DAY, ONE_DAY, EXPRESS, FREIGHT."""

    status: str
    """Status of the ship method. Known values today: ACTIVE."""

    configurations: list[ShippingConfigurationRequest]
    """Per-region configurations for this ship method."""


class ShippingMethodRequestDict(TypedDict):
    ship_method: str
    status: str
    configurations: list[ShippingConfigurationRequestDict]
