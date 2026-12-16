from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel


class StateSubregionRequest(SdkBaseModel):
    state_subregion_code: str = Field(alias="stateSubregionCode")
    state_subregion_name: Optional[str] = Field(default=UNSET, alias="stateSubregionName")


class StateSubregionRequestDict(TypedDict):
    state_subregion_code: str
    state_subregion_name: NotRequired[str]
