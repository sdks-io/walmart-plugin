from __future__ import annotations

from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .payload_get_order_address_response import PayloadGetOrderAddressResponse, PayloadGetOrderAddressResponseDict


class GetOrderAddressResponse(SdkBaseModel):
    """Order identifier and shipping address."""

    payload: Optional[PayloadGetOrderAddressResponse] = UNSET
    """Shipping address for the purchase order. Do not log response bodies containing shipping addresses."""


class GetOrderAddressResponseDict(TypedDict):
    payload: NotRequired[PayloadGetOrderAddressResponseDict]
