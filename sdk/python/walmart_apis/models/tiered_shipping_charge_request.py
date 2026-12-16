from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .money_request import MoneyRequest, MoneyRequestDict


class TieredShippingChargeRequest(SdkBaseModel):
    min_limit: float = Field(alias="minLimit")
    """Lower bound of the tier."""

    max_limit: float = Field(alias="maxLimit")
    """Upper bound of the tier."""

    ship_charge: Optional[MoneyRequest] = Field(default=UNSET, alias="shipCharge")
    """Monetary amount on a request (string value + ISO currency code)."""


class TieredShippingChargeRequestDict(TypedDict):
    min_limit: float
    max_limit: float
    ship_charge: NotRequired[MoneyRequestDict]
