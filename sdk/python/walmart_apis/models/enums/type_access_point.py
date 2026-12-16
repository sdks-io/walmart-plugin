from enum import Enum
from typing import Annotated, TypeAlias

from ...core import open_enum_validator


class TypeAccessPoint(str, Enum):
    PICKUP = "PICKUP"
    DROPOFF = "DROPOFF"

    __str__ = str.__str__


TypeAccessPointOrStr: TypeAlias = Annotated[TypeAccessPoint | str, open_enum_validator(TypeAccessPoint)]
