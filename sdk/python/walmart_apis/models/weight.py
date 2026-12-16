from __future__ import annotations

from typing_extensions import TypedDict

from ..core import SdkBaseModel
from .enums.unit_weight import UnitWeightOrStr


class Weight(SdkBaseModel):
    value: float
    unit: UnitWeightOrStr


class WeightDict(TypedDict):
    value: float
    unit: UnitWeightOrStr
