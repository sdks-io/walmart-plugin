from enum import Enum
from typing import Annotated, TypeAlias

from ...core import open_enum_validator


class UnitWeight(str, Enum):
    OZ = "oz"
    G = "g"
    LB = "lb"
    KG = "kg"

    __str__ = str.__str__


UnitWeightOrStr: TypeAlias = Annotated[UnitWeight | str, open_enum_validator(UnitWeight)]
