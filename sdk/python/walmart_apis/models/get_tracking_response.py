from __future__ import annotations

from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .payload_get_tracking_response import PayloadGetTrackingResponse, PayloadGetTrackingResponseDict


class GetTrackingResponse(SdkBaseModel):
    payload: Optional[PayloadGetTrackingResponse] = UNSET


class GetTrackingResponseDict(TypedDict):
    payload: NotRequired[PayloadGetTrackingResponseDict]
