from __future__ import annotations

from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .payload_shipping_management import PayloadShippingManagement, PayloadShippingManagementDict


class ListShippingTemplatesResponse(SdkBaseModel):
    payload: Optional[PayloadShippingManagement] = UNSET
    """Page of shipping templates and a continuation token."""


class ListShippingTemplatesResponseDict(TypedDict):
    payload: NotRequired[PayloadShippingManagementDict]
