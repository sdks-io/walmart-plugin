from __future__ import annotations

from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .payload_cancel_shipment_response import PayloadCancelShipmentResponse, PayloadCancelShipmentResponseDict


class CancelShipmentResponseShipping(SdkBaseModel):
    payload: Optional[PayloadCancelShipmentResponse] = UNSET


class CancelShipmentResponseShippingDict(TypedDict):
    payload: NotRequired[PayloadCancelShipmentResponseDict]
