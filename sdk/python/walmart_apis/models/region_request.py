from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .sub_region_request import SubRegionRequest, SubRegionRequestDict


class RegionRequest(SdkBaseModel):
    region_code: str = Field(alias="regionCode")
    """Region code. Observed values include ``C`` (48 State), ``H`` (AK and HI) and state-level codes such as ``PA1`` or
    ``TX10``."""

    region_name: Optional[str] = Field(default=UNSET, alias="regionName")
    sub_regions: Optional[list[SubRegionRequest]] = Field(default=UNSET, alias="subRegions")


class RegionRequestDict(TypedDict):
    region_code: str
    region_name: NotRequired[str]
    sub_regions: NotRequired[list[SubRegionRequestDict]]
