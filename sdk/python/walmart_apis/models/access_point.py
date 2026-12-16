from __future__ import annotations

from typing import Any

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .address_merchant_fulfillment_seller_fulfilled_labels import (
    AddressMerchantFulfillmentSellerFulfilledLabels,
    AddressMerchantFulfillmentSellerFulfilledLabelsDict,
)
from .enums.type_access_point import TypeAccessPointOrStr


class AccessPoint(SdkBaseModel):
    access_point_id: str = Field(alias="accessPointId")
    name: str
    type_: Optional[TypeAccessPointOrStr] = Field(default=UNSET, alias="type")
    address: AddressMerchantFulfillmentSellerFulfilledLabels
    operating_hours: Optional[dict[str, Any]] = Field(default=UNSET, alias="operatingHours")
    """Per-day operating hours. Compressed shape; full DayOfWeekTimeMap fidelity tracked in a follow-up PR."""

    timezone: Optional[str] = UNSET
    """IANA timezone name (e.g. America/Los_Angeles)."""


class AccessPointDict(TypedDict):
    access_point_id: str
    name: str
    type_: NotRequired[TypeAccessPointOrStr]
    address: AddressMerchantFulfillmentSellerFulfilledLabelsDict
    operating_hours: NotRequired[dict[str, Any]]
    timezone: NotRequired[str]
