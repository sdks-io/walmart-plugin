from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .money_shipping_management import MoneyShippingManagement, MoneyShippingManagementDict


class TieredShippingCharge(SdkBaseModel):
    min_limit: float = Field(alias="minLimit")
    """Lower bound of the tier."""

    max_limit: float = Field(alias="maxLimit")
    """Upper bound of the tier."""

    ship_charge: Optional[MoneyShippingManagement] = Field(default=UNSET, alias="shipCharge")
    """Canonical monetary amount (string value + ISO currency code)."""


class TieredShippingChargeDict(TypedDict):
    min_limit: float
    max_limit: float
    ship_charge: NotRequired[MoneyShippingManagementDict]
