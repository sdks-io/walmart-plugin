from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .money_shipping_management import MoneyShippingManagement, MoneyShippingManagementDict


class PerShippingCharge(SdkBaseModel):
    unit_of_measure: Optional[str] = Field(default=UNSET, alias="unitOfMeasure")
    """Weight unit of measure the charges apply to."""

    shipping_and_handling: Optional[MoneyShippingManagement] = Field(default=UNSET, alias="shippingAndHandling")
    """Canonical monetary amount (string value + ISO currency code)."""

    charge_per_weight: Optional[MoneyShippingManagement] = Field(default=UNSET, alias="chargePerWeight")
    """Canonical monetary amount (string value + ISO currency code)."""

    charge_per_item: Optional[MoneyShippingManagement] = Field(default=UNSET, alias="chargePerItem")
    """Canonical monetary amount (string value + ISO currency code)."""


class PerShippingChargeDict(TypedDict):
    unit_of_measure: NotRequired[str]
    shipping_and_handling: NotRequired[MoneyShippingManagementDict]
    charge_per_weight: NotRequired[MoneyShippingManagementDict]
    charge_per_item: NotRequired[MoneyShippingManagementDict]
