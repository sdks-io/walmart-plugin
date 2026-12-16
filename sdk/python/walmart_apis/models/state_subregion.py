from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel


class StateSubregion(SdkBaseModel):
    state_subregion_code: Optional[str] = Field(default=UNSET, alias="stateSubregionCode")
    state_subregion_name: Optional[str] = Field(default=UNSET, alias="stateSubregionName")


class StateSubregionDict(TypedDict):
    state_subregion_code: NotRequired[str]
    state_subregion_name: NotRequired[str]
