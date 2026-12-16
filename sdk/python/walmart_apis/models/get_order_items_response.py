from __future__ import annotations

from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .payload_get_order_items_response import PayloadGetOrderItemsResponse, PayloadGetOrderItemsResponseDict


class GetOrderItemsResponse(SdkBaseModel):
    """Response containing the requested order's line items."""

    payload: Optional[PayloadGetOrderItemsResponse] = UNSET
    """Payload containing the purchase order ID and line items."""


class GetOrderItemsResponseDict(TypedDict):
    payload: NotRequired[PayloadGetOrderItemsResponseDict]
