from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .money_request import MoneyRequest, MoneyRequestDict


class PerShippingChargeRequest(SdkBaseModel):
    unit_of_measure: str = Field(alias="unitOfMeasure")
    """Weight unit of measure the charges apply to."""

    shipping_and_handling: Optional[MoneyRequest] = Field(default=UNSET, alias="shippingAndHandling")
    """Monetary amount on a request (string value + ISO currency code)."""

    charge_per_weight: Optional[MoneyRequest] = Field(default=UNSET, alias="chargePerWeight")
    """Monetary amount on a request (string value + ISO currency code)."""

    charge_per_item: Optional[MoneyRequest] = Field(default=UNSET, alias="chargePerItem")
    """Monetary amount on a request (string value + ISO currency code)."""


class PerShippingChargeRequestDict(TypedDict):
    unit_of_measure: str
    shipping_and_handling: NotRequired[MoneyRequestDict]
    charge_per_weight: NotRequired[MoneyRequestDict]
    charge_per_item: NotRequired[MoneyRequestDict]
