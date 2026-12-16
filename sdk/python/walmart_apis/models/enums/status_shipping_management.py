from enum import Enum
from typing import Annotated, TypeAlias

from ...core import open_enum_validator


class StatusShippingManagement(str, Enum):
    """ACTIVE enables the supply source; INACTIVE disables it."""

    ACTIVE = "ACTIVE"
    INACTIVE = "INACTIVE"

    __str__ = str.__str__


StatusShippingManagementOrStr: TypeAlias = Annotated[
    StatusShippingManagement | str, open_enum_validator(StatusShippingManagement)
]
