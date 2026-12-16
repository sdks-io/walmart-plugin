from __future__ import annotations

from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .payload_get_fulfillment_order_shipments_response import (
    PayloadGetFulfillmentOrderShipmentsResponse,
    PayloadGetFulfillmentOrderShipmentsResponseDict,
)


class GetFulfillmentOrderShipmentsResponse(SdkBaseModel):
    payload: Optional[PayloadGetFulfillmentOrderShipmentsResponse] = UNSET


class GetFulfillmentOrderShipmentsResponseDict(TypedDict):
    payload: NotRequired[PayloadGetFulfillmentOrderShipmentsResponseDict]
