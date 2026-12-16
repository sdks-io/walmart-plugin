from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .sub_region import SubRegion, SubRegionDict


class Region(SdkBaseModel):
    region_code: Optional[str] = Field(default=UNSET, alias="regionCode")
    region_name: Optional[str] = Field(default=UNSET, alias="regionName")
    sub_regions: Optional[list[SubRegion]] = Field(default=UNSET, alias="subRegions")


class RegionDict(TypedDict):
    region_code: NotRequired[str]
    region_name: NotRequired[str]
    sub_regions: NotRequired[list[SubRegionDict]]
