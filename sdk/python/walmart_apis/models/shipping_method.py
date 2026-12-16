from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .shipping_configuration import ShippingConfiguration, ShippingConfigurationDict


class ShippingMethod(SdkBaseModel):
    ship_method: Optional[str] = Field(default=UNSET, alias="shipMethod")
    """Ship method. Known values today: VALUE, STANDARD, THREE_DAY, TWO_DAY, ONE_DAY, EXPRESS, FREIGHT."""

    status: Optional[str] = UNSET
    """Status of the ship method. Known values today: ACTIVE."""

    configurations: Optional[list[ShippingConfiguration]] = UNSET


class ShippingMethodDict(TypedDict):
    ship_method: NotRequired[str]
    status: NotRequired[str]
    configurations: NotRequired[list[ShippingConfigurationDict]]
