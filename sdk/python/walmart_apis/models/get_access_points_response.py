from __future__ import annotations

from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .payload_get_access_points_response import PayloadGetAccessPointsResponse, PayloadGetAccessPointsResponseDict


class GetAccessPointsResponse(SdkBaseModel):
    payload: Optional[PayloadGetAccessPointsResponse] = UNSET


class GetAccessPointsResponseDict(TypedDict):
    payload: NotRequired[PayloadGetAccessPointsResponseDict]
