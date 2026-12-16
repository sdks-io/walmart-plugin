from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .state_subregion_request import StateSubregionRequest, StateSubregionRequestDict


class StateRequest(SdkBaseModel):
    state_code: str = Field(alias="stateCode")
    state_name: Optional[str] = Field(default=UNSET, alias="stateName")
    state_subregions: Optional[list[StateSubregionRequest]] = Field(default=UNSET, alias="stateSubregions")


class StateRequestDict(TypedDict):
    state_code: str
    state_name: NotRequired[str]
    state_subregions: NotRequired[list[StateSubregionRequestDict]]
