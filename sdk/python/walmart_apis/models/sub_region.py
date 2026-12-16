from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .state import State, StateDict


class SubRegion(SdkBaseModel):
    sub_region_code: Optional[str] = Field(default=UNSET, alias="subRegionCode")
    sub_region_name: Optional[str] = Field(default=UNSET, alias="subRegionName")
    states: Optional[list[State]] = UNSET


class SubRegionDict(TypedDict):
    sub_region_code: NotRequired[str]
    sub_region_name: NotRequired[str]
    states: NotRequired[list[StateDict]]
