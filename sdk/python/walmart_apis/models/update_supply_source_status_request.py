from __future__ import annotations

from typing_extensions import TypedDict

from ..core import SdkBaseModel
from .enums.status_shipping_management import StatusShippingManagementOrStr


class UpdateSupplySourceStatusRequest(SdkBaseModel):
    """The status to set; every other setting of the supply source is kept."""

    status: StatusShippingManagementOrStr
    """ACTIVE enables the supply source; INACTIVE disables it."""


class UpdateSupplySourceStatusRequestDict(TypedDict):
    status: StatusShippingManagementOrStr
