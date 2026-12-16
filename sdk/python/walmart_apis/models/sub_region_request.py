from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .state_request import StateRequest, StateRequestDict


class SubRegionRequest(SdkBaseModel):
    sub_region_code: str = Field(alias="subRegionCode")
    """Sub-region code. Observed values today: MW, NE, SO, WE."""

    sub_region_name: Optional[str] = Field(default=UNSET, alias="subRegionName")
    states: Optional[list[StateRequest]] = UNSET


class SubRegionRequestDict(TypedDict):
    sub_region_code: str
    sub_region_name: NotRequired[str]
    states: NotRequired[list[StateRequestDict]]
