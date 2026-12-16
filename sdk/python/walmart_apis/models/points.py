from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel


class Points(SdkBaseModel):
    """Points associated with a listing offer."""

    points_number: Optional[int] = Field(default=UNSET, alias="pointsNumber")
    """Number of points associated with the listing offer."""


class PointsDict(TypedDict):
    points_number: NotRequired[int]
