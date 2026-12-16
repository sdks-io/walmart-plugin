from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .state_subregion import StateSubregion, StateSubregionDict


class State(SdkBaseModel):
    state_code: Optional[str] = Field(default=UNSET, alias="stateCode")
    state_name: Optional[str] = Field(default=UNSET, alias="stateName")
    state_subregions: Optional[list[StateSubregion]] = Field(default=UNSET, alias="stateSubregions")


class StateDict(TypedDict):
    state_code: NotRequired[str]
    state_name: NotRequired[str]
    state_subregions: NotRequired[list[StateSubregionDict]]
